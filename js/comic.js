/* ================================================================
   v5.0 漫画分镜：把剧情文字渲染成 3:4 竖版「标准漫画页」（水墨淡彩 · 同游戏画风）
   - COMIC.build(opt) → { pages: [ {art, cap, bubbles:[{who,text}]}, ... ] }
   - UI.showComic(opt) → 漫画弹窗（一页一页往下翻）
   ================================================================ */
window.COMIC = (function () {
  var uid = 0;
  function nid() { return 'cm' + (++uid); }
  var INK = '#3F382C';

  function sky(a, b) {
    var id = nid();
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' +
      '<rect width="300" height="400" fill="url(#' + id + ')"/>';
  }
  function k(d, fill, w) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="' + (w || 2.2) + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  // 把头像嵌进画面
  function charAt(look, x, y, size) {
    var av = IC.avatarSVG(look || {}, 64);
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (size / 64) + ')">' + av + '</g>';
  }
  function cupAt(x, y, size, base, top, sugar) {
    var c = IC.cupSVG(base || 'b_black', top || 't_pearl', sugar || 's50', 64);
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (size / 64) + ')">' + c + '</g>';
  }

  /* ---------------- 场景底板 ---------------- */
  var SCENES = {
    // 老街街景
    street: function () {
      var out = sky('#FBF2DC', '#F1E1BF');
      out += '<circle cx="236" cy="74" r="32" fill="#F7DD9A" opacity=".85"/>';
      out += '<path d="M12,214 L18,196 L30,196 L34,214 M40,214 L45,200 L58,200 L62,214" fill="none" stroke="#B7A282" stroke-width="2" opacity=".8"/>';
      // 远处屋顶
      out += k('M-6,224 L-6,196 L30,170 L66,196 L66,224', '#E8D5B0');
      out += k('M56,224 L56,186 L104,152 L152,186 L152,224', '#F0DFC1');
      out += k('M142,224 L142,200 L190,172 L238,200 L238,224', '#E3CFAA');
      // 窗
      out += '<rect x="20" y="200" width="14" height="14" fill="#F7E0A6" stroke="' + INK + '" stroke-width="1.6"/>';
      out += '<rect x="88" y="188" width="16" height="16" fill="#F7E0A6" stroke="' + INK + '" stroke-width="1.6"/>';
      // 路面
      out += k('M0,224 L300,224 L300,400 L0,400 Z', '#EAD8B4');
      out += '<path d="M16,300 h44 M86,318 h54 M170,286 h40" stroke="#CDB68E" stroke-width="2" stroke-linecap="round"/>';
      // 老槐树
      out += k('M246,330 C240,290 250,250 244,214', 'none', 8);
      out += '<circle cx="232" cy="188" r="34" fill="#9FBE86"/><circle cx="262" cy="200" r="28" fill="#8CAC74"/><circle cx="246" cy="160" r="28" fill="#A9C791"/>';
      out += '<circle cx="236" cy="172" r="6" fill="#CFE0B4" opacity=".8"/><circle cx="258" cy="180" r="4" fill="#CFE0B4" opacity=".8"/>';
      // 灯笼
      out += '<circle cx="52" cy="238" r="7" fill="#E0705A" stroke="' + INK + '" stroke-width="1.8"/><rect x="50" y="229" width="4" height="4" fill="' + INK + '"/>';
      return out;
    },

    // 小店门口
    shop: function () {
      var out = sky('#FCF3DE', '#F3E5C6');
      out += k('M22,400 L22,120 L278,120 L278,400', '#FFFBF1');     // 墙
      out += k('M10,120 L36,52 L264,52 L290,120 Z', '#6F8F52');      // 屋顶
      out += k('M100,52 L150,20 L200,52', 'none', 2.4);              // 屋顶尖
      // 遮阳篷（条纹）
      for (var i = 0; i < 6; i++) {
        out += '<path d="M' + (18 + i * 44) + ',128 L' + (18 + i * 44) + ',156 L' + (62 + i * 44) + ',156 L' + (62 + i * 44) + ',128 Z" fill="' + (i % 2 ? '#FAF4E6' : '#7FA05A') + '" stroke="' + INK + '" stroke-width="1.8"/>';
      }
      out += k('M18,156 Q40,172 62,156 Q84,172 106,156 Q128,172 150,156 Q172,172 194,156 Q216,172 238,156 Q260,172 282,156', 'none', 2);
      // 招牌
      out += k('M92,74 Q92,64 102,64 L198,64 Q208,64 208,74 L208,98 Q208,108 198,108 L102,108 Q92,108 92,98 Z', '#FFF8E8', 2.4);
      out += '<text x="150" y="95" text-anchor="middle" font-size="21" font-weight="700" fill="#41552E" letter-spacing="2">一叶茶铺</text>';
      // 窗
      out += k('M42,188 L128,188 L128,262 L42,262 Z', '#F3DCA6');
      out += '<path d="M85,188 V262 M42,225 H128" stroke="' + INK + '" stroke-width="2"/>';
      // 门
      out += k('M154,176 L228,176 L228,300 L154,300 Z', '#F6E4C2');
      out += k('M162,188 L220,188 L220,238 L162,238 Z', '#FBF0D8');
      out += '<circle cx="216" cy="252" r="4" fill="' + INK + '"/>';
      // 营业中木牌
      out += '<path d="M170,112 V128 M212,112 V128" stroke="' + INK + '" stroke-width="1.8"/>';
      out += k('M162,128 L220,128 L220,152 L162,152 Z', '#FFF8E8', 2);
      out += '<text x="191" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#3F5A2E">营业中</text>';
      // 地面 & 盆栽
      out += k('M0,300 L300,300 L300,400 L0,400 Z', '#DCE4C8');
      out += '<rect x="8" y="268" width="26" height="32" rx="3" fill="#C9835A" stroke="' + INK + '" stroke-width="2"/>';
      out += '<path d="M21,268 q-12,-22 -2,-34 q10,12 2,34 M21,268 q12,-20 4,-30" fill="#8FAE7A" stroke="' + INK + '" stroke-width="1.8"/>';
      // 小猫
      out += '<g transform="translate(242,306)"><ellipse cx="0" cy="14" rx="16" ry="13" fill="#E9A46E" stroke="' + INK + '" stroke-width="2"/><circle cx="0" cy="-2" r="12" fill="#E9A46E" stroke="' + INK + '" stroke-width="2"/><path d="M-10,-8 l-2,-9 l9,4 M10,-8 l2,-9 l-9,4" fill="#E9A46E" stroke="' + INK + '" stroke-width="2"/><circle cx="-4" cy="-3" r="1.5" fill="' + INK + '"/><circle cx="4" cy="-3" r="1.5" fill="' + INK + '"/></g>';
      return out;
    },

    // 店内柜台
    counter: function () {
      var out = '<rect width="300" height="400" fill="#F8F0DA"/>';
      out += '<rect x="18" y="40" width="120" height="90" fill="#F6E3B4" stroke="' + INK + '" stroke-width="2.2"/>';
      out += '<path d="M78,40 V130 M18,85 H138" stroke="' + INK + '" stroke-width="2"/>';
      out += '<circle cx="108" cy="66" r="14" fill="#F7D98E"/>';
      // 吊灯
      out += '<path d="M210,0 V40" stroke="' + INK + '" stroke-width="2"/><path d="M186,62 Q210,34 234,62 Z" fill="#EBC97A" stroke="' + INK + '" stroke-width="2"/>';
      // 架上瓶罐
      out += '<rect x="160" y="120" width="120" height="5" fill="#C9A77C"/>';
      for (var i = 0; i < 4; i++) {
        out += '<rect x="' + (168 + i * 28) + '" y="' + (94 + (i % 2) * 4) + '" width="18" height="26" rx="4" fill="' + ['#CDE3C0', '#F3D9A8', '#F0C3BE', '#CFDCEB'][i] + '" stroke="' + INK + '" stroke-width="1.8"/>';
      }
      // 柜台
      out += k('M0,300 L300,300 L300,400 L0,400 Z', '#E3C99C');
      out += k('M0,300 L300,300 L300,318 L0,318 Z', '#F1DDB9', 2);
      return out;
    },

    // 雨天
    rain: function () {
      var out = sky('#D8E2E9', '#C6D2DC');
      out += '<path d="M0,250 L90,250 L90,200 L46,170 L0,200 Z" fill="#B9C6CF"/>';
      out += '<path d="M120,250 L240,250 L240,190 L180,150 L120,190 Z" fill="#AEBCC6"/>';
      for (var i = 0; i < 26; i++) {
        var x = 8 + (i * 37) % 290, y = 20 + (i * 53) % 250;
        out += '<path d="M' + x + ',' + y + ' l-6,18" stroke="#8FA6B6" stroke-width="1.6" opacity=".55"/>';
      }
      out += k('M0,330 L300,330 L300,400 L0,400 Z', '#D2DCE2');
      out += '<ellipse cx="150" cy="344" rx="72" ry="9" fill="#B5C6D2" opacity=".8"/>';
      // 伞
      out += '<path d="M150,150 Q96,150 92,196 Q120,184 150,190 Q180,184 208,196 Q204,150 150,150 Z" fill="#C97B4A" stroke="' + INK + '" stroke-width="2.2"/>';
      out += '<path d="M150,150 V246 q0,10 -12,10" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
      return out;
    },

    // 夜
    night: function () {
      var out = sky('#2C3A57', '#42536F');
      out += '<circle cx="226" cy="70" r="30" fill="#F5E7B2"/>';
      out += '<circle cx="216" cy="62" r="30" fill="#2C3A57" opacity=".9"/>';
      for (var i = 0; i < 9; i++) out += '<circle cx="' + (24 + (i * 47) % 250) + '" cy="' + (24 + (i * 31) % 90) + '" r="1.8" fill="#F5E7B2"/>';
      // 街屋剪影
      out += '<path d="M0,400 L0,238 L70,238 L86,214 L150,214 L150,260 L230,260 L246,236 L300,236 L300,400 Z" fill="#2A3550"/>';
      out += '<rect x="28" y="258" width="14" height="16" fill="#F2C96B"/><rect x="112" y="236" width="14" height="16" fill="#F2C96B"/>';
      out += '<rect x="270" y="262" width="14" height="16" fill="#F2C96B"/>';
      out += '<circle cx="70" cy="300" r="16" fill="#E9A85C" opacity=".28"/>';
      out += '<circle cx="70" cy="300" r="7" fill="#E9A85C"/>';
      return out;
    },

    // 信纸特写
    letter: function () {
      var out = '<rect width="300" height="400" fill="#EFE0C2"/>';
      out += k('M30,32 L270,32 L270,368 L30,368 Z', '#FFFBF0', 2.4);
      for (var i = 0; i < 12; i++) out += '<path d="M48,' + (76 + i * 24) + ' H252" stroke="#DFD0B0" stroke-width="1.2"/>';
      for (var j = 1; j < 7; j++) {
        out += '<path d="M52,' + (76 + j * 24 - 6) + ' q10,-7 20,0 t20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="#6B5B45" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>';
      }
      out += '<circle cx="222" cy="304" r="20" fill="#C66A5A" opacity=".85"/>';
      out += '<text x="222" y="311" text-anchor="middle" font-size="16" font-weight="700" fill="#FFF6EC">婆</text>';
      return out;
    },

    // 老槐树
    tree: function () {
      var out = sky('#FBF2DC', '#F2E4C4');
      out += k('M152,400 C140,320 160,250 148,170', 'none', 16);
      out += k('M150,240 C120,208 104,196 90,180', 'none', 8);
      out += k('M152,210 C186,186 202,176 214,160', 'none', 8);
      out += '<circle cx="86" cy="150" r="42" fill="#93B27C"/><circle cx="150" cy="118" r="52" fill="#A4C089"/><circle cx="212" cy="146" r="40" fill="#8CAB74"/>';
      out += '<circle cx="120" cy="132" r="8" fill="#CFE0B4" opacity=".75"/><circle cx="182" cy="112" r="6" fill="#CFE0B4" opacity=".75"/><circle cx="204" cy="154" r="5" fill="#CFE0B4" opacity=".7"/>';
      out += k('M0,332 L300,332 L300,400 L0,400 Z', '#DDE5C9');
      out += '<circle cx="96" cy="350" r="5" fill="#C9B27E"/><circle cx="198" cy="362" r="4" fill="#C9B27E"/>';
      return out;
    },

    // 老街茶会
    fair: function () {
      var out = sky('#FDF3DC', '#F3E2BE');
      for (var i = 0; i < 8; i++) {
        var x = 16 + i * 38;
        out += '<path d="M' + x + ',44 L' + (x + 16) + ',44 L' + (x + 8) + ',64 Z" fill="' + ['#E0705A', '#EBC97A', '#8FAE7A', '#7E9CC4'][i % 4] + '" stroke="' + INK + '" stroke-width="1.6"/>';
      }
      out += '<path d="M0,44 Q150,66 300,44" fill="none" stroke="' + INK + '" stroke-width="2"/>';
      out += '<circle cx="80" cy="112" r="15" fill="#E9A85C"/><circle cx="230" cy="118" r="15" fill="#E9A85C"/>';
      out += '<rect x="76" y="126" width="8" height="6" fill="' + INK + '"/><rect x="226" y="132" width="8" height="6" fill="' + INK + '"/>';
      out += k('M0,280 L300,280 L300,330 L0,330 Z', '#F1DFBC');
      out += '<path d="M20,300 h24 M92,300 h30 M170,300 h30 M236,300 h28" stroke="#C9B28A" stroke-width="3" stroke-linecap="round"/>';
      out += k('M0,330 L300,330 L300,400 L0,400 Z', '#DDE5C9');
      return out;
    },

    // 晨光 / 开门
    morning: function () {
      var out = sky('#FFF6DE', '#FBE4BE');
      out += '<circle cx="150" cy="238" r="70" fill="#F8D98E" opacity=".9"/>';
      for (var i = 0; i < 7; i++) {
        var a = (-90 + (i - 3) * 16) * Math.PI / 180;
        out += '<path d="M' + (150 + Math.cos(a) * 82) + ',' + (238 + Math.sin(a) * 82) + ' L' + (150 + Math.cos(a) * 116) + ',' + (238 + Math.sin(a) * 116) + '" stroke="#F0C878" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
      }
      out += k('M0,238 L300,238 L300,400 L0,400 Z', '#EBD9B6');
      return out;
    },

    // 养老院小院
    garden: function () {
      var out = sky('#F7F2E4', '#EFE7D0');
      out += k('M0,240 L300,240 L300,268 L0,268 Z', '#DDD2B8');
      out += k('M0,268 L300,268 L300,400 L0,400 Z', '#DCE4C9');
      out += k('M30,268 L30,352 L34,352 L34,268', 'none', 2);
      // 长椅
      out += k('M96,300 L208,300 L208,312 L96,312 Z', '#C99C68');
      out += k('M96,282 L208,282 L208,296 L96,296 Z', '#D8AE78');
      out += '<path d="M104,312 V342 M200,312 V342" stroke="' + INK + '" stroke-width="3"/>';
      // 树
      out += k('M246,330 C240,286 250,250 244,214', 'none', 8);
      out += '<circle cx="236" cy="190" r="32" fill="#9FBE86"/><circle cx="262" cy="206" r="24" fill="#8CAC74"/>';
      return out;
    }
  };

  function scene(name) { return (SCENES[name] || SCENES.street)(); }

  /* ---------------- 把文字拆成漫画格 ---------------- */
  function splitSentences(text) {
    var out = [], buf = '', depth = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === '\n') { if (buf.trim()) { out.push(buf.trim()); buf = ''; } depth = 0; continue; }
      buf += ch;
      if (ch === '「' || ch === '“') depth++;
      else if (ch === '」' || ch === '”') depth = Math.max(0, depth - 1);
      if (depth === 0 && '。！？!?'.indexOf(ch) >= 0) {
        while (i + 1 < text.length && '」”'.indexOf(text[i + 1]) >= 0) buf += text[++i];
        out.push(buf.trim()); buf = '';
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }

  function cleanCap(c) {
    c = c.trim();
    if (/^(她|他)?(说|问|道|笑道|答道)[，,：:。]?$/.test(c)) return '';   // 只剩一个「她说」的过渡句
    c = c.replace(/^(她|他)?(说|问|道|笑道)[，,：:]\s*/, '');
    c = c.replace(/^[，、：:\s]+/, '').replace(/[，、：:]+$/, '').trim();
    return c;
  }
  function quoteSplit(sent) {
    // 把句子里的「…」抽成对白，其余作为旁白
    var bubbles = [], cap = sent.replace(/「([^「」]*)」/g, function (m, p) { bubbles.push(p); return ''; });
    return { cap: cleanCap(cap), bubbles: bubbles };
  }

  function guessArt(text, kind) {
    if (/雨|伞/.test(text)) return 'rain';
    if (/夜|月亮|路灯|深夜/.test(text)) return 'night';
    if (/茶会|三角旗|挂旗/.test(text)) return 'fair';
    if (/养老院|长椅|小院/.test(text)) return 'garden';
    if (/清晨|早上好|天亮|开门/.test(text)) return 'morning';
    if (/信|纸|字条|照片|笔迹/.test(text)) return 'letter';
    if (/树|槐/.test(text)) return 'tree';
    if (kind === 'letter') return 'letter';
    if (kind === 'reg' || kind === 'bio') return /柜台|吧台|店内|店里/.test(text) ? 'counter' : 'street';
    if (kind === 'town') return 'street';
    return 'shop';
  }

  function build(opt) {
    opt = opt || {};
    var text = (opt.text || '').trim();
    var sents = splitSentences(text);
    var total = text.replace(/\s/g, '').length;
    var n = Math.max(1, Math.min(5, Math.ceil(total / 62)));
    if (opt.panels) n = Math.min(opt.panels, sents.length);
    n = Math.min(n, sents.length || 1);
    // 按字数均衡分成 n 组
    var groups = [], target = total / n, cur = [], len = 0;
    sents.forEach(function (s) {
      cur.push(s); len += s.length;
      if (len >= target * 0.85 && groups.length < n - 1) { groups.push(cur); cur = []; len = 0; }
    });
    if (cur.length) groups.push(cur);
    // 若分组数不足 n 也不补；超过则合并尾巴
    while (groups.length > n) { groups[n - 1] = groups[n - 1].concat(groups.pop()); }

    var panels = groups.map(function (g, i) {
      var caps = [], bubbles = [], who = null;
      g.forEach(function (s) {
        var q = quoteSplit(s);
        if (q.cap) caps.push(q.cap);
        q.bubbles.forEach(function (b) { bubbles.push(b); });
      });
      var joined = g.join('');
      var art = i === 0 ? guessArt(joined, opt.kind) : (i % 2 ? guessArt(joined, opt.kind) : (opt.kind === 'letter' ? 'letter' : guessArt(joined, opt.kind)));
      return { art: art, cap: caps.join('\n'), bubbles: bubbles.slice(0, 2), no: i + 1 };
    });
    return panels;
  }

  /* ---------------- 渲染一页 ---------------- */
  function panelHTML(p, opt) {
    var svg = '<svg viewBox="0 0 300 400" aria-hidden="true">' + scene(p.art);
    var showChar = (opt.kind === 'reg' || opt.kind === 'bio' || (opt.kind === 'side' && opt.look));
    if (showChar && opt.look) svg += charAt(opt.look, opt.charX != null ? opt.charX : 168, opt.charY != null ? opt.charY : 186, opt.charSize || 116);
    if (opt.look2) svg += charAt(opt.look2, 12, 232, 84);
    if (opt.cup && p.art === 'counter') svg += cupAt(224, 248, 46, opt.cup.base, opt.cup.top, opt.cup.sugar);
    svg += '</svg>';
    var html = '<section class="cm-panel"><div class="cm-art">' + svg + '</div>';
    if (p.bubbles.length) {
      html += p.bubbles.map(function (b) {
        return '<div class="cm-bubble"><b>' + (opt.sayWho ? esc(opt.sayWho) : '') + '</b>「' + esc(b) + '」</div>';
      }).join('');
    }
    if (p.cap) html += '<div class="cm-cap">' + esc(p.cap) + '</div>';
    html += '<span class="cm-no">' + p.no + '</span></section>';
    return html;
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function pageHTML(opt) {
    var panels = build(opt);
    return '<div class="cm-wrap">' +
      '<div class="cm-head"><div class="cm-kicker">' + esc(opt.kicker || '') + '</div>' +
      '<div class="cm-title">' + esc(opt.title || '') + '</div>' +
      (opt.sub ? '<div class="cm-sub">' + esc(opt.sub) + '</div>' : '') + '</div>' +
      '<div class="cm-panels">' + panels.map(function (p) { return panelHTML(p, opt); }).join('') + '</div>' +
      '<div class="cm-foot"><button class="btn primary" onclick="' + (opt.onClose || 'UI.closeModal()') + '">' + esc(opt.btn || '看完了') + '</button></div>' +
      '</div>';
  }

  return { build: build, pageHTML: pageHTML, scene: scene, SCENES: Object.keys(SCENES) };
})();
