/* =========================================================================
 * pixel-cat.js — MorphBox 吉祥物「盒盒猫」像素精灵
 * 正面端坐造型：尖耳 / 方形白眼 / 无嘴 / 圆胖身体 / 前爪并拢 / 尾巴绕到身前。
 * 用字符网格定义，canvas 最近邻放大渲染，任意尺寸都保持脆爽像素边。
 * =======================================================================*/
(function (global) {
  // 调色板
  const PALETTE = {
    '.': null,              // 透明
    B: '#FFC81E',           // 基色 鲜金黄（提亮提纯）
    S: '#EDA022',           // 暗部 琥珀金（去土褐）
    H: '#FFE88C',           // 高光 浅金
    W: '#FFFFFF',           // 白眼
    E: '#141414',           // 瞳孔黑
    P: '#E5868F',           // 小鼻子 粉
  };

  /* —— 正面端坐（主形象）—— 18 宽 × 21 高。无嘴。
   * 圆头 + 方白眼 + 小粉鼻 + 圆胖身 + 两只前爪 + 右侧卷尾。 */
  const CAT_SIT = [
    '.....B......B.....',  // 0  耳尖
    '....BBB....BBB....',  // 1
    '....BSB....BSB....',  // 2  耳内暗
    '...BBBBBBBBBBBB...',  // 3  头顶
    '..BBBBBBBBBBBBBB..',  // 4
    '.BBBBBBBBBBBBBBBB.',  // 5
    '.BBBWWBBBBBBWWBBB.',  // 6  眼
    '.BBBWWBBBBBBWWBBB.',  // 7  眼
    '.BBBBBBBBBBBBBBBB.',  // 8
    '.BBBBBBBPPBBBBBBB.',  // 9  鼻
    '.BBBBBBBBBBBBBBBB.',  // 10
    '..BBBBBBBBBBBBBB..',  // 11 脸颊收
    '..BBBBBBBBBBBBBB..',  // 12 脖
    '.BBBBBHHHHHHBBBBB.',  // 13 胸（高光）
    '.BBBBBHHHHHHBBBBB.',  // 14 胸
    '.BBBBBBHHHHBBBBBB.',  // 15 胸收
    '.BBBBBBBBBBBBBBBB.',  // 16 座
    '.BBBBBBBBBBBBBBBB.',  // 17 座
    '.BBBBBBB..BBBBBBB.',  // 18 两脚（正中一缝）
    '.BBBBBBB..BBBBBBB.',  // 19 脚
    '..SSSSS....SSSSS..',  // 20 脚影
  ];

  /* —— 侧身行走，朝左 —— 22 宽 × 16 高。无嘴。 */
  const CAT_WALK = [
    '......................',
    '...BB........BB....SS..',
    '..SHBS......SHBS..SBBS.',
    '..BBBB......BBBB..SBS..',
    '..HBBBBBBBBBBBBB..SB...',
    '.HBBBBBBBBBBBBBBB.SB...',
    '.BWWBBBBBBBWWBBBBBBS...',
    '.BWWBBBBBBBWWBBBBBSB...',
    '.BBBBBBBBBBBBBBBBBBB...',
    'BBBBBBBBBBBBBBBBBBBB...',
    'SBBBBBBBBBBBBBBBBBBBB..',
    'BBBBBBBBBBBBBBBBBBBBS..',
    'BBBBBBBBBBBBBBBBBBBB...',
    'BB..BBB...BBB...BBB...',
    'BB..BBB...BBB...BBB...',
    'SS..SSS...SSS...SSS...',
  ];

  /* —— 跳跃 / 玩耍 —— 20 宽 × 16 高。无嘴。 */
  const CAT_JUMP = [
    '....................',
    '...BB........BB....S.',
    '..SBBS......SBBS..SBS',
    '..BBBB......BBBB.SBB.',
    '..BBBBBBBBBBBBBBSBB..',
    '.BBBBBBBBBBBBBBBBB...',
    '.BWWBBBBBBBWWBBBB....',
    '.BWWBBBBBBBWWBBBBB...',
    '.BBBBBBBBBBBBBBBBB...',
    'BBBBBBBBBBBBBBBBBBB..',
    'BBBBBBBBBBBBBBBBBBB..',
    'SBBBBBBBBBBBBBBBBBS..',
    '.BBBBBBBBBBBBBBBBB...',
    'BB..............BB...',
    'BB..............BB...',
    'SS..............SS...',
  ];

  // 'sit' 与 'face' 都指向新的端坐造型（兼容旧调用）
  const SPRITES = { sit: CAT_SIT, face: CAT_SIT, walk: CAT_WALK, jump: CAT_JUMP };

  /**
   * 渲染像素猫到一个 canvas。
   * @param {Object} opt  pose / scale / flip / palette
   * @returns {HTMLCanvasElement}
   */
  function renderCat(opt = {}) {
    const pose = opt.pose || 'sit';
    const scale = opt.scale || 8;
    const flip = !!opt.flip;
    const pal = Object.assign({}, PALETTE, opt.palette || {});
    const map = SPRITES[pose] || SPRITES.sit;
    const cols = Math.max(...map.map((r) => r.length));
    const rows = map.length;

    const cv = document.createElement('canvas');
    cv.width = cols * scale;
    cv.height = rows * scale;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    for (let y = 0; y < rows; y++) {
      const line = map[y];
      for (let x = 0; x < line.length; x++) {
        const ch = line[x];
        const color = pal[ch];
        if (!color) continue;
        const px = flip ? (cols - 1 - x) : x;
        ctx.fillStyle = color;
        ctx.fillRect(px * scale, y * scale, scale, scale);
      }
    }
    cv.style.imageRendering = 'pixelated';
    cv.dataset.pose = pose;
    return cv;
  }

  function mountCat(container, opt) {
    const cv = renderCat(opt);
    container.appendChild(cv);
    return cv;
  }

  global.PixelCat = { renderCat, mountCat, SPRITES, PALETTE };
})(window);
