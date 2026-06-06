/* ========================================================
 * MorphBox · Tool Bridge
 * --------------------------------------------------------
 * Splits a tool into two iframe views (panel / canvas) and
 * keeps their form state synchronised through the parent
 * shell via postMessage.
 *
 * URL params used by the bridge:
 *   ?view=panel    — render only the control panel section
 *   ?view=canvas   — render only the preview / output section
 *   ?view=full     — (default) render everything (legacy mode)
 *   ?inst=<id>     — pair panel + canvas iframes by instance id
 *
 * The host (parent shell) is expected to:
 *   1. Mount both iframes with matching ?inst= ids.
 *   2. Listen for {type:'mb:state',inst,from,state} messages
 *      and forward to the peer iframe of the same instance.
 *   3. Same for {type:'mb:file',inst,from,inputId,dataUrl,name}
 * ====================================================== */

(function () {
  const params = new URLSearchParams(location.search);
  const view = params.get('view') || 'full';
  const instanceId = params.get('inst') || 'default';
  const theme = params.get('theme');

  document.documentElement.dataset.mbView = view;
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
  }
  if (document.body) document.body.dataset.view = view;
  else document.addEventListener('DOMContentLoaded', () => { document.body.dataset.view = view; });

  /* ---- notify host when a draft receives its first real user edit ---- */
  function announceDirty(event) {
    if (window.parent === window) return;
    const target = event.target;
    if (!target || !target.matches) return;
    if (!target.matches('input, select, textarea, button')) return;
    window.parent.postMessage({ type: 'mb:dirty', inst: instanceId, from: view }, '*');
  }
  document.addEventListener('input', announceDirty, true);
  document.addEventListener('change', announceDirty, true);
  document.addEventListener('click', announceDirty, true);

  /* ---- route shell export buttons to each tool's existing exporter ---- */
  window.addEventListener('message', event => {
    const data = event.data;
    if (!data || data.type !== 'mb:export') return;
    const format = String(data.format || '').toLowerCase();

    if (format === 'svg' && typeof window.exportSvg === 'function') {
      window.exportSvg();
      return;
    }
    if (format === 'png' && typeof window.exportPng === 'function') {
      window.exportPng();
      return;
    }

    const direct =
      format === 'png' ? document.getElementById('exportPng') :
      format === 'svg' ? document.getElementById('exportSvg') :
      null;
    if (direct && !direct.disabled) {
      direct.click();
      return;
    }

    const ringButton = document.querySelector('.export-row .export-trigger');
    const ringFormat = ringButton?.closest('.export-row')?.querySelector('.export-format');
    if (ringButton && ringFormat) {
      ringFormat.value = format;
      ringFormat.dispatchEvent(new Event('change', { bubbles: true }));
      ringButton.click();
      return;
    }

    if (format === 'png') {
      const pixelButton = [...document.querySelectorAll('button')]
        .find(button => button.textContent.trim() === '下载 PNG');
      if (pixelButton && !pixelButton.disabled) pixelButton.click();
    }
  });

  /* ---- theme sync: works in ALL view modes including full ---- */
  window.addEventListener('message', function(ev) {
    const d = ev.data;
    if (!d || d.type !== 'mb:theme') return;
    const light = d.theme === 'light';
    document.documentElement.classList.toggle('theme-light', light);
    document.documentElement.classList.toggle('theme-dark', !light);
    if (document.body) {
      document.body.classList.toggle('theme-light', light);
      document.body.classList.toggle('theme-dark', !light);
    }
    window.dispatchEvent(new CustomEvent('mb:theme', { detail: { theme: d.theme } }));
  });

  if (view === 'full') return; // no syncing needed for legacy embed

  /* ---- native setters (work around React's controlled inputs) ---- */
  const setProp = (proto, name) =>
    Object.getOwnPropertyDescriptor(proto, name).set;
  const nativeSet = {
    input:     setProp(HTMLInputElement.prototype, 'value'),
    checked:   setProp(HTMLInputElement.prototype, 'checked'),
    textarea:  setProp(HTMLTextAreaElement.prototype, 'value'),
    select:    setProp(HTMLSelectElement.prototype, 'value')
  };

  function setValue(el, value) {
    if (el.type === 'checkbox' || el.type === 'radio') {
      nativeSet.checked.call(el, Boolean(value));
      return;
    }
    const set =
      el.tagName === 'TEXTAREA' ? nativeSet.textarea :
      el.tagName === 'SELECT'   ? nativeSet.select   :
                                  nativeSet.input;
    set.call(el, String(value));
  }

  function collectState() {
    const state = {};
    document.querySelectorAll('input[id], select[id], textarea[id]').forEach(el => {
      if (el.type === 'file' || el.type === 'button' || el.type === 'submit') return;
      state[el.id] = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
    });
    return state;
  }

  let suppress = false;
  function applyState(state) {
    suppress = true;
    Object.entries(state || {}).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'file' || el.type === 'button' || el.type === 'submit') return;
      const current = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
      if (String(current) === String(value)) return;
      setValue(el, value);
      el.dispatchEvent(new Event('input',  { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    setTimeout(() => { suppress = false; }, 60);
  }

  /* ---- outbound: broadcast on any form change ---- */
  const sendState = debounce(() => {
    if (suppress) return;
    if (window.parent === window) return;
    window.parent.postMessage({
      type: 'mb:state', inst: instanceId, from: view, state: collectState()
    }, '*');
  }, 35);

  document.addEventListener('input',  e => { if (matchesForm(e.target)) sendState(); }, true);
  document.addEventListener('change', e => {
    if (matchesForm(e.target)) {
      sendState();
      if (e.target.type === 'file') handleFileOutbound(e.target);
    }
  }, true);

  function matchesForm(el) {
    return el && (el.matches && el.matches('input, select, textarea'));
  }

  /* ---- file sync via dataURL ---- */
  function handleFileOutbound(input) {
    if (!input.files || !input.files.length) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = ev => {
      if (window.parent === window) return;
      window.parent.postMessage({
        type: 'mb:file', inst: instanceId, from: view,
        inputId: input.id, dataUrl: ev.target.result, name: file.name, mime: file.type
      }, '*');
    };
    reader.readAsDataURL(file);
  }

  function dataURLtoBlob(dataUrl) {
    const [head, body] = dataUrl.split(',');
    const mime = (/data:(.*?);base64/.exec(head) || [, 'application/octet-stream'])[1];
    const bin = atob(body);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([u8], { type: mime });
  }

  function applyIncomingFile(payload) {
    const input = document.getElementById(payload.inputId);
    if (!input || input.type !== 'file') return;
    try {
      const blob = dataURLtoBlob(payload.dataUrl);
      const file = new File([blob], payload.name || 'image', { type: payload.mime || blob.type });
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    } catch (err) {
      console.warn('mb:file apply failed', err);
    }
  }

  /* ---- inbound: receive peer state / file ---- */
  window.addEventListener('message', e => {
    const d = e.data;
    if (!d || typeof d !== 'object') return;
    if (d.inst !== instanceId) return;
    if (d.type === 'mb:theme') {
      document.documentElement.classList.toggle('theme-light', d.theme === 'light');
      document.documentElement.classList.toggle('theme-dark', d.theme === 'dark');
      window.dispatchEvent(new CustomEvent('mb:theme', { detail: { theme: d.theme } }));
      return;
    }
    if (d.from === view) return;
    if (d.type === 'mb:state') applyState(d.state);
    else if (d.type === 'mb:file') applyIncomingFile(d);
    else if (d.type === 'mb:request-state') {
      // host or peer asks us to resend our current state
      window.parent.postMessage({
        type: 'mb:state', inst: instanceId, from: view, state: collectState()
      }, '*');
    }
  });

  /* ---- announce ready ---- */
  function announce() {
    if (window.parent === window) return;
    window.parent.postMessage({ type: 'mb:ready', inst: instanceId, view }, '*');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', announce);
  } else {
    announce();
  }

  /* ---- utils ---- */
  function debounce(fn, ms) {
    let t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }
})();
