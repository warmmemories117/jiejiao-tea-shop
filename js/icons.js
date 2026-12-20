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

  function avatarSVG(o, size) {
    o = o || {};
    var bg = o.bg || '#E7EFD9';
    var hair = o.hair || HAIRS[(o.seed || 0) % HAIRS.length];
    var skin = o.skin || SKINS[(o.seed || 0) % SKINS.length];
    var style = o.style == null ? ((o.seed || 0) % 6) : o.style;
    var acc = o.acc || 'none';
    var s = size || 44;
    var hairSvg = '';
    if (style === 0) hairSvg = '<path d="M17,27 Q17,12 32,12 Q47,12 47,27 Q44,19 32,19 Q20,19 17,27 Z" fill="' + hair + '"/>';
    else if (style === 1) hairSvg = '<path d="M16,30 Q15,11 32,11 Q49,11 48,30 L46,38 Q44,34 44,26 Q32,22 20,26 Q20,34 18,38 Z" fill="' + hair + '"/>';
    else if (style === 2) hairSvg = '<path d="M15,46 Q13,11 32,11 Q51,11 49,46 L44,46 Q46,34 44,25 Q32,21 20,25 Q18,34 20,46 Z" fill="' + hair + '"/>';
    else if (style === 3) hairSvg = '<path d="M18,26 Q18,13 32,13 Q46,13 46,26 Q44,20 32,20 Q20,20 18,26 Z" fill="' + hair + '"/><circle cx="32" cy="11" r="6" fill="' + hair + '"/>';
    else if (style === 4) hairSvg = '<path d="M18,27 Q18,13 32,13 Q46,13 46,27 Q43,20 32,20 Q21,20 18,27 Z" fill="' + hair + '"/><circle cx="19" cy="16" r="4.6" fill="' + hair + '"/><circle cx="45" cy="16" r="4.6" fill="' + hair + '"/>';
    else hairSvg = '<path d="M18,26 Q18,13 32,13 Q46,13 46,26 Q43,20 32,20 Q28,20 26,21 Q24,30 22,42 Q16,40 16,32 Z" fill="' + hair + '"/>';
    var accSvg = '';
    if (acc === 'glasses') accSvg = '<circle cx="26.5" cy="30" r="4.6" fill="rgba(255,255,255,.25)" stroke="#4A4336" stroke-width="1.6"/><circle cx="37.5" cy="30" r="4.6" fill="rgba(255,255,255,.25)" stroke="#4A4336" stroke-width="1.6"/><line x1="31" y1="30" x2="33" y2="30" stroke="#4A4336" stroke-width="1.6"/>';
    else if (acc === 'clip') accSvg = '<rect x="41" y="20" width="8" height="3.4" rx="1.6" fill="#E8806A" transform="rotate(28 45 22)"/>';
    else if (acc === 'flower') accSvg = '<circle cx="44" cy="20" r="3" fill="#F3B7C6"/><circle cx="48" cy="18" r="2.4" fill="#F8D98C"/><circle cx="46" cy="23" r="2.4" fill="#FFF1E0"/>';
    else if (acc === 'cap') accSvg = '<path d="M18,22 Q32,8 46,22 L50,23 L50,26 L18,26 Z" fill="#4E6B3C"/><rect x="16" y="24" width="32" height="3.4" rx="1.6" fill="#3D5630"/>';
    else if (acc === 'phone') accSvg = '<rect x="12" y="36" width="9" height="15" rx="2.4" fill="#3B3B45"/><rect x="13.4" y="37.6" width="6.2" height="10.6" rx="1.2" fill="#A9D4E8"/>';
    else if (acc === 'headphone') accSvg = '<path d="M17,29 Q17,12 32,12 Q47,12 47,29" fill="none" stroke="#4A4336" stroke-width="3.2" stroke-linecap="round"/><rect x="14.4" y="25" width="5.6" height="10" rx="2.6" fill="#C97B4A"/><rect x="44" y="25" width="5.6" height="10" rx="2.6" fill="#C97B4A"/>';
    var eyes = '<circle cx="26.5" cy="30" r="1.9" fill="#3B352B"/><circle cx="37.5" cy="30" r="1.9" fill="#3B352B"/>';
    if (acc === 'glasses') eyes = '<circle cx="26.5" cy="30" r="1.5" fill="#3B352B"/><circle cx="37.5" cy="30" r="1.5" fill="#3B352B"/>';
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="31" fill="' + bg + '"/>' +
      '<path d="M12,64 Q14,48 32,48 Q50,48 52,64 Z" fill="' + (o.cloth || '#8FAE7A') + '"/>' +
      '<circle cx="32" cy="31" r="14.5" fill="' + skin + '"/>' +
      hairSvg +
      eyes +
      '<path d="M28.5,36.5 Q32,39.6 35.5,36.5" fill="none" stroke="#8A5A4A" stroke-width="1.8" stroke-linecap="round"/>' +
      accSvg +
      '</svg>';
  }

  function shopSVG() {
    return '<svg viewBox="0 0 340 230" class="shop-illust" aria-hidden="true">' +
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
      // 遮阳篷
      '<path d="M46,88 L294,88 L284,112 L56,112 Z" fill="#7FA05A" stroke="#4A4336" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M86,88 L74,112 M126,88 L118,112 M166,88 L162,112 M206,88 L206,112 M246,88 L250,112" stroke="#FAF4E6" stroke-width="9" opacity=".85"/>' +
      // 窗
      '<rect x="62" y="122" width="96" height="62" rx="5" fill="#FBE8B6" stroke="#4A4336" stroke-width="2.6"/>' +
      '<line x1="110" y1="122" x2="110" y2="184" stroke="#4A4336" stroke-width="2.2"/>' +
      '<line x1="62" y1="153" x2="158" y2="153" stroke="#4A4336" stroke-width="2.2"/>' +
      '<circle cx="88" cy="140" r="9" fill="#FFFDF8" stroke="#4A4336" stroke-width="2"/><line x1="94" y1="134" x2="100" y2="126" stroke="#C97B4A" stroke-width="3" stroke-linecap="round"/>' +
      // 门
      '<rect x="176" y="120" width="58" height="78" rx="5" fill="#F6E2BD" stroke="#4A4336" stroke-width="2.6"/>' +
      '<rect x="184" y="130" width="26" height="34" rx="3" fill="#FBE8B6" stroke="#4A4336" stroke-width="2"/>' +
      '<circle cx="223" cy="164" r="3" fill="#4A4336"/>' +
      // 小挂牌「营业中」
      '<rect x="186" y="132" width="38" height="18" rx="4" fill="#7FA05A"/>' +
      '<text x="205" y="145" text-anchor="middle" font-size="10" fill="#FFFDF8" font-weight="700">营业中</text>' +
      // 盆栽
      '<rect x="28" y="168" width="22" height="26" rx="4" fill="#C97B4A"/>' +
      '<path d="M39,168 Q24,150 30,138 Q42,148 39,168 Q46,140 56,142 Q56,158 39,168" fill="#7FA05A" stroke="#4E6B3C" stroke-width="2"/>' +
      '<rect x="288" y="172" width="20" height="22" rx="4" fill="#C97B4A"/>' +
      '<circle cx="298" cy="160" r="13" fill="#8FB56A" stroke="#4E6B3C" stroke-width="2"/>' +
      // 猫
      '<ellipse cx="262" cy="196" rx="15" ry="9" fill="#E9C79B"/>' +
      '<circle cx="274" cy="188" r="8" fill="#E9C79B"/>' +
      '<path d="M268,183 L268,176 L273,180 Z M279,180 L282,175 L283,182 Z" fill="#E9C79B" stroke="#B08A5E" stroke-width="1.4"/>' +
      '<path d="M252,196 Q242,188 246,180" fill="none" stroke="#E9C79B" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="272" cy="188" r="1.2" fill="#4A4336"/><circle cx="277" cy="188" r="1.2" fill="#4A4336"/>' +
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
