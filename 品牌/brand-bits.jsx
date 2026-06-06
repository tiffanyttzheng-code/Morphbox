/* brand-bits.jsx — MorphBox 品牌组件
 * 导出到 window.MorphBrand: Cat, Wordmark, CnBoxes, SqCorners, PAL
 */
const { useRef, useEffect } = React;

/* —— 像素猫 React 包装 —— */
function Cat({ pose = 'sit', scale = 8, flip = false, palette = null, style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.innerHTML = '';
    el.appendChild(window.PixelCat.renderCat({ pose, scale, flip, palette }));
  }, [pose, scale, flip, JSON.stringify(palette)]);
  return <span ref={ref} style={{ lineHeight: 0, ...style }}></span>;
}

/* —— 配色变体 —— */
const PAL = {
  pink:  { B: '#FFB3BA', S: '#E5868F', H: '#FFD6DA' },
  blue:  { B: '#9FD3F2', S: '#5FA8DA', H: '#CDEBFF' },
  green: { B: '#A7E8B8', S: '#6FC089', H: '#D2F5DC' },
};

/* —— 混合大小写：MorphBox，“Box” 描金 —— */
function WordmarkMixed({ size = 36 }) {
  return (
    <span className="wm" style={{ fontSize: size }}>
      <span style={{ color: '#fff' }}>Morph</span>
      <span style={{ color: 'var(--gold)' }}>Box</span>
    </span>
  );
}

/* —— 英文字标：MORPHB[O]X，最后一个 O = 像素盒 —— */
function Wordmark({ size = 36, stacked = false }) {
  const O = <span className="box-o" style={{ fontSize: size }}><i></i></span>;
  if (stacked) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.12 }}>
        <span className="wm" style={{ fontSize: size }}>MORPH</span>
        <span className="wm" style={{ fontSize: size }}>B{O}X</span>
      </div>
    );
  }
  return (
    <span className="wm" style={{ fontSize: size }}>MORPHB{O}X</span>
  );
}

/* —— 中文盒格字：变 / 形 / 盒 各居一盒 —— */
function CnBoxes({ size = 32, gap = 8 }) {
  const cell = Math.round(size * 1.32);
  return (
    <div className="cn-boxes" style={{ gap }}>
      {['变', '形', '盒'].map((c) => (
        <span key={c} className="cn-cell" style={{ width: cell, height: cell, fontSize: size }}>
          <i className="corner tl"></i>
          <i className="corner br"></i>
          {c}
        </span>
      ))}
    </div>
  );
}

/* —— 正方形盒徽四角金标 —— */
function SqCorners() {
  return (
    <React.Fragment>
      {['tl', 'tr', 'bl', 'br'].map((p) => (
        <span key={p} className={`corner ${p}`}>
          <b className="h"></b><b className="v"></b>
        </span>
      ))}
    </React.Fragment>
  );
}

window.MorphBrand = { Cat, Wordmark, WordmarkMixed, CnBoxes, SqCorners, PAL };
