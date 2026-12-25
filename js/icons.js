/* 《街角茶饮铺》SVG 图标 —— 杯子、配料、头像、店面 */
window.IC = (function () {
  var uid = 0;

  function cupSVG(baseId, topId, sugarId, size, opts) {
    opts = opts || {};
    var b = D.BASE_MAP[baseId], t = D.TOP_MAP[topId];
    var liquid = b ? b.color : '#E8DFC8';
    var ink = b ? b.ink : '#9C8F62';
    var id = 'cp' + (++uid);
    var s = size || 64;
    var hot = opts.hot || opts.ice === 'hot';

    // 配料：每种配料有专属的杯内画法（item-art.js 的 IC.cupTops），没有则退回旧的圆点/方块
    var tops = '';
    var fn = window.IC && IC.cupTops && IC.cupTops[topId];
    if (fn) tops = fn();
    else if (t) {
      var topColor = t.color, topInk = t.ink, kind = t.kind;
      if (kind === 'foam') tops = '<path d="M13,36 Q20,28 30,33 Q40,27 51,34 L50,44 Q32,48 14,44 Z" fill="' + topColor + '" stroke="' + topInk + '" stroke-width="1.4"/>';
      else if (kind === 'cube') [[22,66],[31,70],[40,65],[27,60],[36,58],[44,71]].forEach(function (c) { tops += '<rect x="' + (c[0]-3.4) + '" y="' + (c[1]-3.4) + '" width="6.8" height="6.8" rx="1.6" fill="' + topColor + '" stroke="' + topInk + '" stroke-width="1"/>'; });
      else [[22,66,3.4],[30,71,3.2],[38,65,3.4],[45,69,3.0],[33,61,2.8],[26,58,2.4]].forEach(function (c) { tops += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + topColor + '" stroke="' + topInk + '" stroke-width="1"/>'; });
    }

    // 冰块（少冰 1 块 / 正常冰 3 块）
    var ice = '';
    var cubes = opts.ice === 'normal' ? [[21, 37, -12], [32, 34.5, 8], [40, 39, -6]] : (opts.ice === 'less' ? [[28, 36, 9]] : []);
    cubes.forEach(function (c) {
      ice += '<rect x="' + (c[0] - 4.2) + '" y="' + (c[1] - 4.2) + '" width="8.4" height="8.4" rx="2" fill="rgba(255,255,255,.62)" stroke="#B9CFDB" stroke-width="1.2" transform="rotate(' + c[2] + ' ' + c[0] + ' ' + c[1] + ')"/>' +
        '<path d="M' + (c[0] - 2.4) + ' ' + (c[1] - 2) + ' l2.6 -1.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" transform="rotate(' + c[2] + ' ' + c[0] + ' ' + c[1] + ')"/>';
    });

    var sugarTag = '';
    if (sugarId) {
      var n = { s0: 0, s30: 1, s50: 2, s70: 3, s100: 4 }[sugarId] || 0;
      for (var i = 0; i < 4; i++) sugarTag += '<circle cx="' + (21 + i * 6) + '" cy="79.5" r="1.7" fill="' + (i < n ? 'rgba(255,253,245,.95)' : 'rgba(255,253,245,.28)') + '"/>';
    }

    // 热气（热饮）
    var steam = '';
    if (hot) {
      steam = '<g stroke="#B9AE97" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85">' +
        '<path d="M22 14c-2-2.4 2-3.4 0-6s2-3.4 0-6"/><path d="M32 15c-2-2.4 2-3.4 0-6s2-3.4 0-6"/><path d="M42 14c-2-2.4 2-3.4 0-6s2-3.4 0-6"/></g>';
    }

    // 吸管（默认有；热饮无；带盖时从盖顶穿出）
    var straw = '';
    if (!hot && !opts.noStraw) straw = '<line x1="40" y1="22" x2="50" y2="3" stroke="#C97B4A" stroke-width="4.6" stroke-linecap="round"/>';

    // 杯盖
    var lid = '';
    if (opts.lid) {
      lid = '<path d="M9 19 Q32 9 55 19 L55 25 Q55 27 53 27 L11 27 Q9 27 9 25 Z" fill="#FFFDF8" stroke="#4A4336" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M15 19 Q32 13 49 19" fill="none" stroke="#4A4336" stroke-width="1.4" opacity=".45"/>' +
        '<rect x="8.5" y="24" width="47" height="5" rx="2.5" fill="#F4ECD8" stroke="#4A4336" stroke-width="1.8"/>';
    }

    return '<svg class="cup-svg" width="' + s + '" height="' + Math.round(s * 1.25) + '" viewBox="0 0 64 84" aria-hidden="true">' +
      '<defs><clipPath id="' + id + '"><path d="M13,24 L51,24 L45.5,76 Q45,80 41,80 L23,80 Q19,80 18.5,76 Z"/></clipPath></defs>' +
      steam + straw +
      '<g clip-path="url(#' + id + ')">' +
        '<rect x="8" y="24" width="48" height="58" fill="#FBF7EE"/>' +
        '<rect x="8" y="33" width="48" height="52" fill="' + liquid + '"/>' +
        '<rect x="8" y="33" width="48" height="4" fill="' + ink + '" opacity=".25"/>' +
        tops + ice + sugarTag +
      '</g>' +
      '<path d="M13,24 L51,24 L45.5,76 Q45,80 41,80 L23,80 Q19,80 18.5,76 Z" fill="none" stroke="#4A4336" stroke-width="2" stroke-linejoin="round" opacity=".55"/>' +
      '<rect x="9" y="17" width="46" height="8" rx="4" fill="#FFFDF8" stroke="#4A4336" stroke-width="2" opacity=".82"/>' +
      lid +
      (opts.lid && !hot ? '<line x1="41" y1="20" x2="48" y2="3" stroke="#C97B4A" stroke-width="4.4" stroke-linecap="round"/>' : '') +
      '</svg>';
  }

  function itemSVG(id, size) {
    var b = D.BASE_MAP[id], t = D.TOP_MAP[id];
    var s = size || 28;
    if (b) {
      return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32" aria-hidden="true">' +
        '<circle cx="16" cy="16" r="14" fill="' + b.color + '"/>' +
        '<path d="M8,20 Q16,10 24,20 Q16,17 8,20 Z" fill="' + b.ink + '" opacity=".75"/>' +
        '<circle cx="16" cy="13" r="2.2" fill="#FFFDF8" opacity=".8"/>' +
        '</svg>';
    }
    if (t) {
      var inner = '';
      if (t.kind === 'foam') inner = '<path d="M6,17 Q10,11 16,15 Q22,10 26,17 L26,21 L6,21 Z" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1.2"/>';
      else if (t.kind === 'cube') inner = '<rect x="8" y="13" width="6" height="6" rx="1.4" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1"/><rect x="15" y="15" width="6" height="6" rx="1.4" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1"/><rect x="19" y="11" width="6" height="6" rx="1.4" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1"/>';
      else inner = '<circle cx="11" cy="16" r="3" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1"/><circle cx="17" cy="18" r="3" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1"/><circle cx="22" cy="14" r="2.6" fill="' + t.color + '" stroke="' + t.ink + '" stroke-width="1"/>';
      return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32" aria-hidden="true">' +
        '<circle cx="16" cy="16" r="14" fill="#FFF8EA" stroke="#D9CDB4" stroke-width="1.5"/>' + inner + '</svg>';
    }
    return '';
  }

  var SKINS = ['#F6D7BA', '#F1CBA6', '#E9BC94', '#F8DFC8'];
  var HAIRS = ['#2E2A26', '#4A3528', '#5B4636', '#3A3A44', '#6B4A3A', '#2F2F38'];

  function shade(hex, amt) {
    // 颜色加深/变浅一点（amt 负数变深）
    try {
      var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      r = Math.max(0, Math.min(255, Math.round(r * (1 + amt))));
      g = Math.max(0, Math.min(255, Math.round(g * (1 + amt))));
      b = Math.max(0, Math.min(255, Math.round(b * (1 + amt))));
      return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    } catch (e) { return hex; }
  }

  function avatarSVG(o, size) {
    o = o || {};
    var bg = o.bg || '#E7EFD9';
    var seed = o.seed || 0;
    var hair = o.hair || HAIRS[seed % HAIRS.length];
    var skin = o.skin || SKINS[seed % SKINS.length];
    var style = o.style == null ? (seed % 6) : o.style;
    var acc = o.acc || 'none';
    var cloth = o.cloth || '#8FAE7A';
    var clothD = shade(cloth, -0.22), skinD = shade(skin, -0.14), hairL = shade(hair, 0.5);
    var s = size || 44;
    var id = 'av' + (++uid);

    /* —— 头发：统一发际线基准（脸椭圆 cx32 cy29 rx13.8 ry14.6）+ 六种发型 —— */
    // 发帽外轮廓：从左鬓越过发顶到右鬓（所有发型共用）
    var CAP = 'M17.9,31.4 C16.6,19.8 23.2,12.2 32,12.2 C40.8,12.2 47.4,19.8 46.1,31.4';
    var back = '', front = '';
    if (style === 0) {
      // 利落短发 · 碎刘海
      front = '<path d="' + CAP + ' C45.6,27.2 44.8,24.6 43.2,22.8 C41.2,24.3 38.6,24.5 36.4,23.1 C34.4,24.5 31.6,24.5 29.4,23.1 C27.2,24.3 24.6,24.2 22.4,22.8 C20.6,24.4 19.2,27 17.9,31.4 Z" fill="' + hair + '"/>';
    } else if (style === 1) {
      // 齐刘海短发（bob）
      back = '<path d="M15.8,33 C14.4,20 22.6,11.8 32,11.8 C41.4,11.8 49.6,20 48.2,33 L48.4,42.6 C47.6,45.6 43.8,45.8 42.6,43.2 L43.2,27.6 C40,25.2 36,24.4 32,24.4 C28,24.4 24,25.2 20.8,27.6 L21.4,43.2 C20.2,45.8 16.4,45.6 15.6,42.6 Z" fill="' + hair + '"/>';
      front = '<path d="' + CAP + ' L45.6,25.4 C42.6,22.8 37.6,21.8 32,21.8 C26.4,21.8 21.4,22.8 18.4,25.4 Z" fill="' + hair + '"/>';
    } else if (style === 2) {
      // 长发 · 中分
      back = '<path d="M14.4,36 C12.4,19.4 22.4,11.4 32,11.4 C41.6,11.4 51.6,19.4 49.6,36 L51,50.4 C49.6,55 45.4,54.6 43.4,50 L43.2,28 C39.6,24.8 36.2,24 32,24 C27.8,24 24.4,24.8 20.8,28 L20.6,50 C18.6,54.6 14.4,55 13,50.4 Z" fill="' + hair + '"/>';
      front = '<path d="' + CAP + ' C45.8,27.6 44.6,23.8 42,21.4 C39.4,23 36.6,22.2 34.4,19.8 C33.6,18.6 32.8,17.8 32,17.4 C31.2,17.8 30.4,18.6 29.6,19.8 C27.4,22.2 24.6,23 22,21.4 C19.4,23.8 18.1,27.6 17.9,31.4 Z" fill="' + hair + '"/>';
    } else if (style === 3) {
      // 发髻（丸子头）
      back = '<circle cx="32" cy="10.4" r="6.4" fill="' + hair + '"/><path d="M25.2,9.6 Q32,5.6 38.8,9.6" fill="none" stroke="' + hairL + '" stroke-width="1.4" stroke-linecap="round" opacity=".45"/>';
      front = '<path d="' + CAP + ' C45.4,27.8 43.8,23.6 40.6,21.6 C37,20.6 34,20 32,19.4 C30,20 27,20.6 23.4,21.6 C20.2,23.6 18.6,27.8 17.9,31.4 Z" fill="' + hair + '"/>';
    } else if (style === 4) {
      // 双马尾
      back = '<ellipse cx="15.2" cy="31.4" rx="4.8" ry="7.6" fill="' + hair + '"/><ellipse cx="48.8" cy="31.4" rx="4.8" ry="7.6" fill="' + hair + '"/><circle cx="17.6" cy="23.6" r="2" fill="' + hairL + '"/><circle cx="46.4" cy="23.6" r="2" fill="' + hairL + '"/>';
      front = '<path d="' + CAP + ' L45.8,26 C43,23.4 38,22.4 32,22.4 C26,22.4 21,23.4 18.2,26 Z" fill="' + hair + '"/>';
    } else {
      // 侧分短发 · 斜刘海
      back = '<path d="M16.6,33 C15.4,20.4 23,12.2 32,12.2 C41,12.2 48.6,20.4 47.4,33 L47,39.4 C45.6,41.4 43,41 42.6,38.6 L43.2,27 C39.6,24.8 35.8,24 32,24 C28.2,24 24.4,24.8 20.8,27 L21.4,38.6 C21,41 18.4,41.4 17,39.4 Z" fill="' + hair + '"/>';
      front = '<path d="' + CAP + ' C45.6,29 44.4,25 42.2,22.8 C38.4,24.6 33.4,24.4 29.6,22 C26,20.4 22.4,21.6 20.4,24.4 C19.2,26.2 18.4,28.8 17.9,31.4 Z" fill="' + hair + '"/>';
    }
    /* 发丝高光 */
    var shine = '<path d="M22.6,18.4 Q26.6,15.4 32.4,15.2" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity=".26"/>';

    /* —— 五官 —— */
    var eyeR = acc === 'glasses' ? 1.9 : 2.05;
    var eyes = '<ellipse cx="26.4" cy="30.2" rx="' + (eyeR + 0.2) + '" ry="' + (eyeR + 0.2) + '" fill="#3B352B"/>' +
      '<ellipse cx="37.6" cy="30.2" rx="' + (eyeR + 0.2) + '" ry="' + (eyeR + 0.2) + '" fill="#3B352B"/>' +
      '<circle cx="27.1" cy="29.4" r=".78" fill="#FFFFFF"/><circle cx="38.3" cy="29.4" r=".78" fill="#FFFFFF"/>';
    var brows = '<path d="M23.2,25.8 Q26.2,24.4 29.4,25.6" fill="none" stroke="' + shade(hair, -0.1) + '" stroke-width="1.25" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M34.6,25.6 Q37.8,24.4 40.8,25.8" fill="none" stroke="' + shade(hair, -0.1) + '" stroke-width="1.25" stroke-linecap="round" opacity=".85"/>';
    var blush = '<ellipse cx="22.6" cy="34" rx="3" ry="1.8" fill="#E8927F" opacity=".3"/><ellipse cx="41.4" cy="34" rx="3" ry="1.8" fill="#E8927F" opacity=".3"/>';
    var nose = '<path d="M31.5,32.6 q.5,.7 1.1,.1" fill="none" stroke="' + skinD + '" stroke-width="1.15" stroke-linecap="round"/>';
    var mouth = '<path d="M28.6,36.2 Q32,39.4 35.4,36.2" fill="none" stroke="#8A5A4A" stroke-width="1.7" stroke-linecap="round"/>';

    /* —— 配饰 —— */
    var acc = o.acc || 'none';
    var accSvg = accArt(acc) + (o.acc2 ? accArt(o.acc2) : '');
    function accArt(acc) {
    var a = '';
    if (acc === 'glasses') {
      a = '<circle cx="26.4" cy="30.2" r="5" fill="rgba(255,255,255,.28)" stroke="#4A4336" stroke-width="1.5"/>' +
        '<circle cx="37.6" cy="30.2" r="5" fill="rgba(255,255,255,.28)" stroke="#4A4336" stroke-width="1.5"/>' +
        '<path d="M31.4,30.2 h1.2 M21.4,29.4 l-3,-.8 M42.6,29.4 l3,-.8" stroke="#4A4336" stroke-width="1.4" stroke-linecap="round" fill="none"/>';
    } else if (acc === 'clip') {
      a = '<g transform="rotate(24 43 20)"><rect x="38.4" y="18.2" width="9.4" height="3.6" rx="1.8" fill="#E8806A"/><rect x="40.4" y="19.3" width="5.2" height="1.2" rx=".6" fill="#FFD9C8"/></g>';
    } else if (acc === 'flower') {
      a = '<g transform="translate(43.4 19.4)"><circle cx="0" cy="-2.9" r="2.3" fill="#F3B7C6"/><circle cx="2.8" cy="-.9" r="2.3" fill="#F3B7C6"/><circle cx="1.7" cy="2.4" r="2.3" fill="#F3B7C6"/><circle cx="-1.7" cy="2.4" r="2.3" fill="#F3B7C6"/><circle cx="-2.8" cy="-.9" r="2.3" fill="#F3B7C6"/><circle cx="0" cy="0" r="1.7" fill="#F8D98C"/><path d="M2.6,3.4 q2.4,.8 3.2,2.6 q-2.6,.2-3.6-1.8Z" fill="#8FAE7A"/></g>';
    } else if (acc === 'cap') {
      a = '<path d="M17.8,21.8 Q32,7.6 46.2,21.8 L50.6,22.8 Q51.6,25.2 47.2,25.4 L17.8,25.4 Z" fill="#4E6B3C"/><rect x="15.8" y="22.6" width="32.4" height="3.6" rx="1.7" fill="#3D5630"/><circle cx="32" cy="11.6" r="1.7" fill="#C9A24A"/>';
    } else if (acc === 'phone') {
      a = '<rect x="11.4" y="35.6" width="9.8" height="16" rx="2.6" fill="#3B3B45"/><rect x="12.9" y="37.2" width="6.8" height="11.2" rx="1.3" fill="#A9D4E8"/><circle cx="16.3" cy="50" r=".8" fill="#6D6D7A"/>';
    } else if (acc === 'headphone') {
      a = '<path d="M17.2,29.4 Q17.2,11.6 32,11.6 Q46.8,11.6 46.8,29.4" fill="none" stroke="#4A4336" stroke-width="3.2" stroke-linecap="round"/><rect x="13.8" y="24.6" width="6.2" height="11.2" rx="2.9" fill="#C97B4A"/><rect x="44" y="24.6" width="6.2" height="11.2" rx="2.9" fill="#C97B4A"/><rect x="15.2" y="26.2" width="1.8" height="8" rx=".9" fill="#E8B08C"/><rect x="45.4" y="26.2" width="1.8" height="8" rx=".9" fill="#E8B08C"/>';
    } else if (acc === 'scarf') {
      a = '<path d="M20.4,44.6 Q26,48.6 32,48.6 Q38,48.6 43.6,44.6 L45.4,51 Q32,55.6 18.6,51 Z" fill="#C96A57"/><path d="M40.6,50.4 L44.8,60.6 L39.4,61.6 L36.4,51.6 Z" fill="#B85B49"/><path d="M22,47.8 Q32,52 42,47.8" fill="none" stroke="#F6D6C6" stroke-width="1.1" opacity=".55"/>';
    } else if (acc === 'apron') {
      a = '<path d="M23.6,47.4 L23.6,64 L40.4,64 L40.4,47.4 Q32,51.4 23.6,47.4 Z" fill="#E9D9B8" opacity=".95"/><path d="M25.4,46.6 Q32,50.6 38.6,46.6" fill="none" stroke="#C9B28A" stroke-width="1.5"/><path d="M27.4,51.2 h9.2" stroke="#C9B28A" stroke-width="1.2"/>';
    }
    return a;
    }

    /* —— 身体与衣领 —— */
    var collar = '<path d="M25.4,46.6 L32,53.4 L38.6,46.6 L36.4,45.4 L32,49.6 L27.6,45.4 Z" fill="#FFF9EC" opacity=".92"/>';

    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<defs><clipPath id="' + id + '"><circle cx="32" cy="32" r="31"/></clipPath></defs>' +
      '<circle cx="32" cy="32" r="31" fill="' + bg + '"/>' +
      '<circle cx="32" cy="30" r="24" fill="#FFFFFF" opacity=".22"/>' +
      '<g clip-path="url(#' + id + ')">' +
        back +
        '<path d="M8.4,64.4 C9.4,53 19,45.6 32,45.6 C45,45.6 54.6,53 55.6,64.4 Z" fill="' + cloth + '"/>' +
        '<path d="M8.4,64.4 C9.4,53 19,45.6 32,45.6 L32,50.4 C23,50.6 16.6,56 15.4,64.4 Z" fill="' + clothD + '" opacity=".45"/>' +
        collar +
        '<rect x="27.4" y="39.2" width="9.2" height="8.6" rx="4" fill="' + skinD + '"/>' +
        '<ellipse cx="18.6" cy="30.6" rx="2.5" ry="3.2" fill="' + skin + '"/><ellipse cx="45.4" cy="30.6" rx="2.5" ry="3.2" fill="' + skin + '"/>' +
        '<ellipse cx="32" cy="29" rx="13.8" ry="14.6" fill="' + skin + '"/>' +
        '<path d="M21.4,20.6 Q32,16.6 42.6,20.6" fill="none" stroke="' + skinD + '" stroke-width="1.2" opacity=".35"/>' +
        brows + eyes + blush + nose + mouth +
        front + shine +
        accSvg +
      '</g>' +
      '<circle cx="32" cy="32" r="30.4" fill="none" stroke="rgba(70,55,25,.16)" stroke-width="1.2"/>' +
      '</svg>';
  }

  function shopSVG() {
    return '<svg viewBox="0 0 340 230" class="shop-illust" aria-hidden="true">' +
      '<defs><linearGradient id="shopGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF5D6"/><stop offset="1" stop-color="#F5D999"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="340" height="230" rx="20" fill="#F7EFDD"/>' +
      '<circle cx="290" cy="46" r="26" fill="#F4D98E" opacity=".8"/>' +
      '<path d="M0,190 Q90,178 170,188 Q260,198 340,186 L340,230 L0,230 Z" fill="#DCE7C8"/>' +
      // 店体
      '<rect x="42" y="70" width="256" height="128" rx="8" fill="#FFFBF2" stroke="#4A4336" stroke-width="3"/>' +
      // 屋檐
      '<path d="M30,72 L52,44 L288,44 L310,72 Z" fill="#4E6B3C" stroke="#2F4526" stroke-width="3" stroke-linejoin="round"/>' +
      // 招牌
      '<rect x="112" y="52" width="116" height="30" rx="6" fill="#FAF4E6" stroke="#4A4336" stroke-width="2.4"/>' +
      '<text x="170" y="73" text-anchor="middle" font-size="17" fill="#4E6B3C" font-weight="700" font-family="Songti SC, STSong, serif" letter-spacing="4">一叶茶铺</text>' +
      // 遮阳篷（带荷叶边）
      '<path d="M46,88 L294,88 L284,112 L56,112 Z" fill="#7FA05A" stroke="#4A4336" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M86,88 L74,112 M126,88 L118,112 M166,88 L162,112 M206,88 L206,112 M246,88 L250,112" stroke="#FAF4E6" stroke-width="9" opacity=".85"/>' +
      '<path d="M56,112 q19,13 38,0 q19,13 38,0 q19,13 38,0 q19,13 38,0 q19,13 38,0 q19,13 38,0" fill="#7FA05A" stroke="#4A4336" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      // 窗
      '<rect x="62" y="122" width="96" height="62" rx="5" fill="#FBE8B6" stroke="#4A4336" stroke-width="2.6"/>' +
      '<line x1="110" y1="122" x2="110" y2="184" stroke="#4A4336" stroke-width="2.2"/>' +
      '<line x1="62" y1="153" x2="158" y2="153" stroke="#4A4336" stroke-width="2.2"/>' +
      '<circle cx="88" cy="140" r="9" fill="#FFFDF8" stroke="#4A4336" stroke-width="2"/><line x1="94" y1="134" x2="100" y2="126" stroke="#C97B4A" stroke-width="3" stroke-linecap="round"/>' +
      // 门（玻璃窗 + 木门板 + 把手）
      '<rect x="176" y="120" width="58" height="78" rx="5" fill="#F6E2BD" stroke="#4A4336" stroke-width="2.6"/>' +
      '<rect x="184" y="128" width="42" height="32" rx="4" fill="url(#shopGlass)" stroke="#4A4336" stroke-width="2"/>' +
      '<path d="M190,156 L203,134 M197,157 L208,141" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>' +
      '<rect x="184" y="166" width="42" height="26" rx="3" fill="#F9EAC9" stroke="#4A4336" stroke-width="1.6" opacity=".9"/>' +
      '<circle cx="224" cy="163" r="2.6" fill="#4A4336"/>' +
      // 吊牌「营业中」：两根绳吊在遮阳篷下
      '<line x1="250" y1="112" x2="253" y2="120" stroke="#8A6D4A" stroke-width="1.8" stroke-linecap="round"/>' +
      '<line x1="282" y1="112" x2="279" y2="120" stroke="#8A6D4A" stroke-width="1.8" stroke-linecap="round"/>' +
      '<rect x="238" y="119" width="56" height="27" rx="5.5" fill="#FFFBF2" stroke="#4A4336" stroke-width="2.2"/>' +
      '<rect x="242" y="123" width="48" height="19" rx="3.4" fill="none" stroke="#7FA05A" stroke-width="1.5"/>' +
      '<circle cx="240.5" cy="123.5" r="2" fill="#4A4336"/><circle cx="291.5" cy="123.5" r="2" fill="#4A4336"/>' +
      '<text x="266" y="138" text-anchor="middle" font-size="12.5" fill="#4E6B3C" font-weight="700" font-family="Songti SC, STSong, serif" letter-spacing="2">营业中</text>' +
      // 盆栽（左）
      '<rect x="28" y="168" width="22" height="26" rx="4" fill="#C97B4A"/>' +
      '<path d="M39,168 Q24,150 30,138 Q42,148 39,168 Q46,140 56,142 Q56,158 39,168" fill="#7FA05A" stroke="#4E6B3C" stroke-width="2"/>' +
      // 小圆灌木（右）
      '<rect x="292" y="172" width="20" height="22" rx="4" fill="#C97B4A"/>' +
      '<circle cx="302" cy="160" r="13" fill="#8FB56A" stroke="#4E6B3C" stroke-width="2"/>' +
      '<path d="M295,158 q7,-5 14,-1 M296,163 q8,-4 13,0" stroke="#6E9450" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/>' +
      // 小猫：坐在门边的橘白猫（正脸，带条纹、铃铛、胡须）
      '<ellipse cx="260" cy="212.5" rx="18" ry="4" fill="#B6C79C" opacity=".65"/>' +
      '<path d="M272,207 Q284,209 285,199 Q286,192 281,189" fill="none" stroke="#E2AE70" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M247,212 C244,200 248,190 260,190 C272,190 276,200 273,212 Z" fill="#F2C893" stroke="#8A6A45" stroke-width="2" stroke-linejoin="round"/>' +
      '<ellipse cx="260" cy="205.5" rx="8" ry="6" fill="#FBF0DA"/>' +
      '<ellipse cx="253.5" cy="211.4" rx="4.4" ry="2.5" fill="#FBF0DA" stroke="#8A6A45" stroke-width="1.4"/>' +
      '<ellipse cx="266.5" cy="211.4" rx="4.4" ry="2.5" fill="#FBF0DA" stroke="#8A6A45" stroke-width="1.4"/>' +
      '<path d="M250.5,172 L248,159 L260,166.5 Z M269.5,172 L272,159 L260,166.5 Z" fill="#F2C893" stroke="#8A6A45" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M251.6,169.6 L250.4,163.4 L256,166.8 Z M268.4,169.6 L269.6,163.4 L264,166.8 Z" fill="#F3B6A8"/>' +
      '<circle cx="260" cy="180" r="12.5" fill="#F2C893" stroke="#8A6A45" stroke-width="2"/>' +
      '<path d="M256,168.6 L256,164 M260,167.6 L260,163 M264,168.6 L264,164" stroke="#D9A768" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="255" cy="180" r="2.1" fill="#3B352B"/><circle cx="265" cy="180" r="2.1" fill="#3B352B"/>' +
      '<circle cx="255.8" cy="179.2" r=".7" fill="#FFFDF8"/><circle cx="265.8" cy="179.2" r=".7" fill="#FFFDF8"/>' +
      '<path d="M258.3,184.2 h3.4 l-1.7,2 Z" fill="#D8837A"/>' +
      '<path d="M260,186.2 q-2.2,2.6 -4.2,.8 M260,186.2 q2.2,2.6 4.2,.8" stroke="#8A5A4A" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M249,183.2 l-6.5,-1.2 M249,186.6 l-6.5,1.4 M271,183.2 l6.5,-1.2 M271,186.6 l6.5,1.4" stroke="#8A6A45" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path d="M251.5,192.6 q8.5,4.4 17,0" stroke="#C96F55" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="260" cy="196.4" r="2.1" fill="#F2C14E" stroke="#B8862F" stroke-width="1.1"/>' +
      '</svg>';
  }

  function wallSVG() {
    return '<svg viewBox="0 0 390 200" class="wall-svg" aria-hidden="true">' +
      // 吊灯
      '<line x1="196" y1="0" x2="196" y2="28" stroke="#8A6D4A" stroke-width="2.5"/>' +
      '<path d="M176,52 Q180,31 196,31 Q212,31 216,52 Z" fill="#E3B85C" stroke="#8A6D4A" stroke-width="2" stroke-linejoin="round"/>' +
      '<ellipse cx="196" cy="55" rx="19" ry="4.5" fill="#FFF1C2" opacity=".85"/>' +
      '<circle cx="196" cy="62" r="30" fill="#FFE9A8" opacity=".22"/>' +
      // 窗
      '<rect x="22" y="34" width="118" height="90" rx="6" fill="#FBEBC4" stroke="#B58E5E" stroke-width="4"/>' +
      '<path d="M23,104 Q58,90 81,102 Q110,88 139,100 L139,123 L23,123 Z" fill="#BFD3A6" opacity=".55"/>' +
      '<line x1="81" y1="34" x2="81" y2="124" stroke="#B58E5E" stroke-width="3"/>' +
      '<line x1="22" y1="79" x2="140" y2="79" stroke="#B58E5E" stroke-width="3"/>' +
      '<circle cx="110" cy="52" r="8" fill="#F6D98E"/>' +
      // 窗台 + 盆栽
      '<rect x="12" y="126" width="138" height="8" rx="3" fill="#C9A27A"/>' +
      '<rect x="44" y="108" width="18" height="18" rx="3" fill="#C97B4A"/>' +
      '<path d="M53,108 Q40,94 46,83 Q56,92 53,108 Q62,81 70,85 Q68,100 53,108" fill="#7FA05A" stroke="#4E6B3C" stroke-width="1.6" stroke-linejoin="round"/>' +
      // 小黑板菜单
      '<rect x="158" y="66" width="64" height="46" rx="5" fill="#3F4A39" stroke="#8A6D4A" stroke-width="4"/>' +
      '<line x1="168" y1="79" x2="212" y2="79" stroke="#F4EAD2" stroke-width="2.4" opacity=".8"/>' +
      '<line x1="168" y1="89" x2="204" y2="89" stroke="#F4EAD2" stroke-width="2.4" opacity=".65"/>' +
      '<line x1="168" y1="99" x2="196" y2="99" stroke="#F4EAD2" stroke-width="2.4" opacity=".5"/>' +
      // 架子与茶罐
      '<rect x="236" y="112" width="136" height="7" rx="3" fill="#C9A27A"/>' +
      '<rect x="244" y="80" width="20" height="32" rx="4" fill="#DCE7C8" stroke="#8A6D4A" stroke-width="2"/>' +
      '<rect x="248" y="74" width="12" height="8" rx="2" fill="#B58E5E"/>' +
      '<rect x="272" y="86" width="22" height="26" rx="4" fill="#F5D9A8" stroke="#8A6D4A" stroke-width="2"/>' +
      '<rect x="276" y="80" width="14" height="8" rx="2" fill="#B58E5E"/>' +
      '<rect x="302" y="78" width="18" height="34" rx="4" fill="#D9A9A0" stroke="#8A6D4A" stroke-width="2"/>' +
      '<rect x="306" y="72" width="10" height="8" rx="2" fill="#B58E5E"/>' +
      '<ellipse cx="346" cy="101" rx="16" ry="12" fill="#7FA05A" stroke="#4E6B3C" stroke-width="2"/>' +
      '<path d="M361,97 Q369,93 366,86" stroke="#4E6B3C" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<rect x="340" y="87" width="12" height="4" rx="2" fill="#4E6B3C"/>' +
      '</svg>';
  }

  return { cupSVG: cupSVG, itemSVG: itemSVG, avatarSVG: avatarSVG, shopSVG: shopSVG, wallSVG: wallSVG };
})();
