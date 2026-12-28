/* 《街角茶饮铺》界面核心：通用组件、标题、营业前、打烊结算 */
window.UI = {
  screen: 'title', overlay: null, overlayArg: null, recipeTab: 'own', story: null, modal: null,
  ARCH_EMOJI: { student: '🎒', office: '💼', elder: '🍵', kid: '🧒', nightowl: '🌙', visitor: '📷', otaku: '🎀' }
};

(function () {
  var D = window.D;
  function S() { return window.S; }
  function $(s, r) { return G.$(s, r); }
  function esc(s) { return G.esc(s); }

  // ---------- 音效（交给 SFX 引擎，见 js/sfx.js） ----------
  UI.sfx = function (kind, arg) { if (window.SFX) { try { SFX.play(kind, arg); } catch (e) {} } };
  UI.musicScene = function () {
    if (!window.S || UI.screen === 'title') return 'title';
    if (UI.screen === 'prep') return 'prep';
    if (UI.screen === 'close') { try { var r = window.S.lastReport; return (r && r.net < 0) ? 'close_loss' : 'close'; } catch (e) { return 'close'; } }
    if (UI.screen === 'service') {
      try {
        if (G.isFairDay() || G.festival()) return 'service_fest';
        if (window.S.weatherId === 'rain' || window.S.weatherId === 'cold' || window.S.compDays > 0) return 'service_rain';
      } catch (e) {}
      return 'service';
    }
    return 'prep';
  };
  UI.syncAudio = function () {
    if (!window.SFX) return;
    var st = (window.S && window.S.settings) || {};
    SFX.setSfx(st.sound !== false);
    SFX.setMusic(st.music !== false);
    if (typeof document !== 'undefined' && document.hidden) return;   // 页面在后台：不同步播放
    if (UI.screen === 'title' || (window.S && (UI.screen === 'service' || UI.screen === 'prep' || UI.screen === 'close'))) {
      var scene = UI.musicScene();
      if (SFX.playScene) SFX.playScene(scene, UI.screen === 'service' ? 'service' : 'prep');
      else SFX.startMusic(UI.screen === 'service' ? 'service' : 'prep');
    } else SFX.stopMusic();
  };

  // ---------- Toast ----------
  UI.toast = function (msg, kind) {
    var box = $('#toasts'); if (!box) return;
    while (box.children.length >= 3) box.removeChild(box.firstChild);
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || 'info');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, 2100);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  };

  // ---------- 模态 ----------
  UI.openModal = function (html) {
    UI.modal = html;
    var m = $('#modal'); m.innerHTML = '<div class="modal-box">' + html + '</div>'; m.classList.remove('hidden');
  };
  UI.closeModal = function () { UI.modal = null; var m = $('#modal'); m.classList.add('hidden'); m.innerHTML = ''; if (UI.refreshHud) UI.refreshHud(); };
  UI.refreshHud = function () {
    try {
      if (!window.S) return;
      var els = document.querySelectorAll('.hud-money');
      for (var i = 0; i < els.length; i++) els[i].textContent = '¥' + G.fmt(window.S.money);
      // 小游戏组的「今日零花钱 / 最高分」也一起更新
      var slot = document.querySelector('.mini-group .slots');
      if (slot) {
        var ss = window.S, mm = ss.mini || {};
        var got = (mm.day === ss.day) ? (mm.got || 0) : 0;
        slot.textContent = '今日零花钱 ¥' + G.fmt(got) + ' / ¥60' + (mm.best ? ' · 最高 ' + mm.best + ' 分' : '');
      }
    } catch (e) {}
  };
  UI.confirmModal = function (title, text, okLabel, fn) {
    window.__confirmCb = fn;
    UI.openModal('<h3>' + esc(title) + '</h3><p class="modal-text">' + text + '</p><div class="modal-btns"><button class="btn" onclick="UI.closeModal()">再想想</button><button class="btn primary" onclick="UI.closeModal();(window.__confirmCb||function(){})()">' + esc(okLabel) + '</button></div>');
  };

  // ---------- 通用小组件 ----------
  function starsHTML(rep) {
    var full = Math.floor(rep), half = rep - full >= 0.5;
    var out = '';
    for (var i = 0; i < 5; i++) out += '<span class="' + (i < full ? 'on' : (i === full && half ? 'half' : 'off')) + '">★</span>';
    return '<span class="stars" title="口碑">' + out + '</span>';
  }
  UI.starsHTML = starsHTML;

  function hudHTML() {
    var s = S(), d = G.today();
    return '<div class="hud">' +
      '<div class="hud-l"><b>第 ' + s.day + ' 天</b><span class="hud-date">' + d.label + ' · ' + d.season.icon + d.season.name + (d.year > 1 ? ' · 第' + d.year + '年' : '') + '</span></div>' +
      '<div class="hud-r"><span class="hud-money">¥' + G.fmt(s.money) + '</span><span class="hud-rep">' + starsHTML(s.rep) + '<em>' + s.rep.toFixed(1) + '</em></span></div>' +
      '</div>';
  }

  function staffLook(id) {
    var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
    return { seed: h, bg: ['#E7EFD9', '#F3E1DC', '#E3E0D2', '#DDE5EC'][h % 4], cloth: ['#7FA05A', '#C97B4A', '#5B7DB1', '#B08D57'][h % 4], style: h % 6, acc: ['none', 'glasses', 'clip', 'none'][h % 4] };
  }
  UI.staffLook = staffLook;
  UI.desktop = function () { try { return !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches); } catch (e) { return false; } };

  // ---------- 标题页 ----------
  UI.showTitle = function () {
    UI.screen = 'title'; UI.overlay = null; UI.render();
  };

  function renderTitle() {
    var has = G.hasSave();
    var saved = has ? G.load() : null;
    if (saved) UI.pendingSave = saved;
    var el = $('#screen');
    el.innerHTML = '<div class="title-screen">' +
      '<div class="title-illu">' + IC.shopSVG() + '</div>' +
      '<h1 class="title-logo">街角茶饮铺</h1>' +
      '<p class="title-sub">白天出杯 · 打烊算账 · 把一间小店做成一条街的招牌</p>' +
      (saved ? '<div class="title-save">📁 第 ' + saved.day + ' 天 · ¥' + G.fmt(saved.money) + ' · ' + saved.rep.toFixed(1) + '★ · ' + esc(saved.name) + '</div>' : '') +
      '<div class="title-btns">' +
      (saved ? '<button class="btn primary big" onclick="UI.continueGame()">继续经营 →</button>' : '') +
      '<button class="btn ' + (saved ? '' : 'primary ') + 'big" onclick="UI.newGameAsk()">' + (saved ? '另开一家新店' : '开一家小店 →') + '</button>' +
      '<button class="btn ghost" onclick="UI.openOverlay(\'help\')">怎么玩</button>' +
      '</div>' +
      '<div class="sound-hint hidden" id="soundHint" onclick="UI.kickAudio ? UI.kickAudio() : 0">♪ 轻触屏幕 · 播放配乐</div>' +
      '<p class="title-foot">自动存档在本地 · 不用联网 · v5.0</p>' +
      '</div>';
  }
  UI.continueGame = function () {
    var s = UI.pendingSave || G.load();
    if (!s) { UI.showTitle(); return; }
    window.S = s;
    if (s.lastReport) { UI.screen = 'close'; } else { UI.screen = 'prep'; }
    UI.render();
  };
  UI.newGameAsk = function () {
    var hasOld = false, oldDay = 0;
    try { var raw = localStorage.getItem('tea_shop_save_v1'); if (raw) { hasOld = true; oldDay = (JSON.parse(raw).day || 0); } } catch (e) {}
    UI.openModal('<h3>开一家新店</h3>' +
      '<p class="modal-text">外婆留下的街角小铺空了半年。卷帘门一拉，灰尘在阳光里飞。<br>门楣上的旧匾，你想写什么字？</p>' +
      (hasOld ? '<p class="modal-text warn-txt">⚠ 会覆盖现有的第 ' + oldDay + ' 天存档</p>' : '') +
      '<input id="shopNameInput" class="text-input" maxlength="10" value="一叶茶铺" placeholder="店名（最多 10 字）">' +
      '<div class="modal-btns"><button class="btn" onclick="UI.closeModal()">再想想</button><button class="btn primary" onclick="UI.startNewGame()">挂匾开张</button></div>');
    setTimeout(function () { var i = $('#shopNameInput'); if (i) { i.focus(); i.select(); } }, 60);
  };
  UI.startNewGame = function () {
    var i = $('#shopNameInput'); var name = (i && i.value.trim()) || '一叶茶铺';
    UI.closeModal();
    G.newGame(name);
    window.S.flags.tutPending = 'intro';
    UI.screen = 'prep'; UI.overlay = null;
    UI.render();
  };

  // ---------- 营业前 ----------
  UI.enterPrep = function () { UI.screen = 'prep'; UI.overlay = null; UI.render(); };

  function regularsHint(store) {
    var s = S(), list = [];
    D.REGULARS.forEach(function (reg) {
      if (reg.locId !== store.locId) return;
      if (s.day < reg.fromDay) return;
      var rs = s.regulars[reg.id];
      if (rs.chapter >= 4) { if (Math.random() < 0.4) list.push(reg); return; }
      var onMenu = store.menu.indexOf(reg.usual) >= 0;
      list.push(reg);
    });
    if (!list.length) return '';
    var out = '<div class="reg-hint"><b>今日可能来的熟客</b>';
    list.forEach(function (reg) {
      var rs = s.regulars[reg.id];
      var r = D.RECIPE_MAP[reg.usual];
      var onMenu = store.menu.indexOf(reg.usual) >= 0;
      var star = rs.chapter >= 4 ? ' · 老友' : '';
      out += '<div class="reg-line ' + (onMenu ? '' : 'warn') + '">' + IC.avatarSVG(reg.look, 26) +
        '<span class="rl-name">' + reg.name + star + '</span>' +
        '<span class="rl-want">' + (onMenu ? '' : '未上架 ') + r.name + '</span>' +
        (onMenu ? '' : '<span class="rl-alert">记得上架备料</span>') + '</div>';
    });
    return out + '</div>';
  }

  // 今日活动（联动 / 折扣）：开门前选一个
  function actHTML(store) {
    var s = S(), cur = s.todayAct;
    var out = '<div class="card act-card"><div class="act-head"><b>今日活动</b><span class="muted small">开门前挑一个（也可不挑），只对今天这家店生效</span></div><div class="act-chips">';
    D.ACTS.forEach(function (a) {
      out += '<button class="chip act-chip' + (cur === a.id ? ' on' : '') + '" onclick="UI.setAct(\'' + a.id + '\')" title="' + esc(a.desc) + '">' + a.icon + ' ' + a.name + (a.cost ? ' <em>¥' + a.cost + '</em>' : '') + '</button>';
    });
    out += '</div>';
    if (cur && D.ACT_MAP[cur]) out += '<div class="act-desc">' + D.ACT_MAP[cur].icon + ' ' + esc(D.ACT_MAP[cur].desc) + '</div>';
    else out += '<div class="act-desc muted">不办活动也成——点上面任意一个就办。</div>';
    return out + '</div>';
  }
  UI.setAct = function (id) {
    var s = S();
    s.todayAct = (s.todayAct === id) ? null : id;
    try { UI.sfx('click'); } catch (e) {}
    G.save(); UI.render();
  };
  function forecastHTML(store) {
    var d = G.today(), w = G.weather(), f = d.festival, loc = G.locOf(store);
    var fc = G.forecast(store), de = G.decorEff(store);
    var mix = fc.mix;
    var mixHtml = '';
    D.ARCH_IDS.forEach(function (a) {
      if ((mix[a] || 0) < 0.03) return;
      var tr = D.ARCHS[a].trait;
      mixHtml += '<span class="mix-chip" title="' + esc(tr ? ('【' + tr.name + '】' + tr.desc) : '') + '">' + UI.ARCH_EMOJI[a] + ' ' + D.ARCHS[a].name + ' ' + Math.round(mix[a] * 100) + '%</span>';
    });
    return '<div class="card forecast">' +
      '<div class="fc-top"><span class="fc-title">今日预测</span><b class="fc-num">约 ' + fc.lo + '–' + fc.hi + ' 位客人</b></div>' +
      '<div class="fc-mix">' + mixHtml + '</div>' +
      '<div class="fc-traits">' + D.ARCH_IDS.filter(function (a) { return (mix[a] || 0) >= 0.03; }).map(function (a) {
        var t = D.ARCHS[a].trait; return t ? '<span title="' + esc(t.desc) + '">' + t.name + '</span>' : '';
      }).join('') + '</div>' +
      '<div class="fc-factors">' +
        '<span class="fac">' + w.icon + ' ' + w.name + ' ×' + w.flow.toFixed(2) + '</span>' +
        '<span class="fac">' + d.season.icon + ' ' + d.season.name + ' ×' + d.season.flow.toFixed(2) + '</span>' +
        (f ? '<span class="fac fest">' + f.icon + ' ' + f.name + ' ×' + f.flow.toFixed(2) + '</span>' : '') +
        '<span class="fac">口碑 ×' + G.repFactor().toFixed(2) + '</span>' +
        (de.flow ? '<span class="fac">装修 ×' + (1 + de.flow).toFixed(2) + '</span>' : '') +
        (store.lv > 1 ? '<span class="fac">店铺 Lv' + store.lv + ' ×' + G.lvFlow(store).toFixed(2) + '</span>' : '') +
        (fc.capped ? '<span class="fac">☕ 已达单店日接待上限 40</span>' : '') +
      '</div>' +
      (f ? '<div class="fc-fest-desc">' + f.icon + ' <b>' + f.name + '</b>：' + f.desc + '</div>' : '') +
      regularsHint(store) +
      '</div>';
  }

  function menuHTML(store) {
    var s = S();
    var slots = G.menuSlots(store);
    var out = '<div class="sec-head"><h3>今日菜单</h3><span class="slots">' + store.menu.length + '/' + slots + ' 槽位</span></div><div class="card menu-card">';
    if (!store.menu.length) out += '<div class="empty">菜单是空的——点下面去茶谱里挑一款上架吧。</div>';
    store.menu.forEach(function (id) {
      var r = D.RECIPE_MAP[id];
      var rev = G.menuReview(store, id);
      var price = G.priceOf(store, id), rec = G.recPrice(r);
      var cups = G.maxCups(store, id);
      var ratio = price / rec;
      var tipBit = ratio > 1.15 ? '<span class="warn-txt">⚠ 偏贵，客流会掉</span>' : ratio <= 0.85 ? '<span class="good-txt">实惠走量</span>' : '';
      out += '<div class="m-row">' +
        '<div class="m-ico">' + IC.cupSVG(r.base, r.top, r.sugar, 34) + '</div>' +
        '<div class="m-main">' +
          '<div class="m-name">' + esc(r.name) + ' <span class="tag ' + rev.cls + '">' + rev.tag + '</span>' + (r.season ? ' <span class="tag season">当季限定</span>' : '') + '</div>' +
          '<div class="m-parts">' + G.parts(r) + '</div>' +
          '<div class="m-sub">可售 <b class="' + (cups > 0 ? '' : 'bad') + '">' + cups + '</b> 杯 · 成本 ¥' + G.fmt(G.cost(r)) + ' · 推荐 ¥' + G.fmt(rec) + ' ' + tipBit + '</div>' +
        '</div>' +
        '<div class="m-ops">' +
          '<div class="stepper"><button onclick="UI.stepPrice(\'' + id + '\',-1)">−</button><span class="price-val">¥' + G.fmt(price) + '</span><button onclick="UI.stepPrice(\'' + id + '\',1)">+</button></div>' +
          '<button class="link danger" onclick="UI.toggleMenu(\'' + id + '\')">下架</button>' +
        '</div></div>';
    });
    out += '<div class="menu-foot">' +
      '<button class="btn soft" onclick="UI.openOverlay(\'recipes\',\'own\')">📖 茶谱 · 上架新茶</button>' +
      '<button class="btn soft" onclick="UI.openOverlay(\'recipes\',\'research\')">🔬 研发新配方</button>' +
      '</div></div>';
    return out;
  }

  function restockInfo(store) {
    var need = GAME.restockNeed(store), total = 0, cnt = 0;
    Object.keys(need).forEach(function (id) {
      var d = need[id] - G.stockOf(store, id);
      if (d > 0) { var it = D.BASE_MAP[id] || D.TOP_MAP[id]; total += d * it.cost; cnt += d; }
    });
    return { need: need, total: Math.round(total * 10) / 10, cnt: cnt };
  }
  function stockRow(store, id, need) {
    var it = D.BASE_MAP[id] || D.TOP_MAP[id];
    var q = G.stockOf(store, id), nd = need[id] || 0;
    var low = q < nd;
    return '<div class="s-row ' + (low ? 'low' : '') + '">' +
      '<div class="s-ico">' + IC.itemSVG(id, 26) + '</div>' +
      '<div class="s-main"><div class="s-name">' + it.name + (it.season ? ' <span class="tag season">当季</span>' : '') + '</div>' +
      '<div class="s-meta">库存 <b>' + q + '</b>' + (nd ? ' · 预计需要 ' + nd : '') + ' · ¥' + G.fmt(it.cost) + '/份</div></div>' +
      '<div class="s-btns"><button class="btn tiny" onclick="UI.buy(\'' + id + '\',1)">+1</button><button class="btn tiny" onclick="UI.buy(\'' + id + '\',5)">+5</button></div>' +
      '</div>';
  }
  function stockHTML(store) {
    var s = S(), seasonId = G.seasonId();
    var need = GAME.restockNeed(store);
    var menuItems = {};
    (store.menu || []).forEach(function (id) { var r = D.RECIPE_MAP[id]; menuItems[r.base] = 1; menuItems[r.top] = 1; });
    var first = [], rest = [];
    D.BASES.forEach(function (b) { (menuItems[b.id] ? first : rest).push(b.id); });
    D.TOPS.forEach(function (t) {
      if (t.season && t.season !== seasonId && !(store.stock[t.id] > 0)) return;
      (menuItems[t.id] ? first : rest).push(t.id);
    });
    var ri = restockInfo(store);
    var out = '<div class="sec-head"><h3>备料进货</h3><span class="slots">' + (ri.cnt ? '按预测还差 ¥' + G.fmt(ri.total) + '（' + ri.cnt + ' 份）' : '库存充足') + '</span></div>';
    out += '<div class="card stock-card">';
    if (first.length) {
      out += '<div class="stock-sub">菜单用料</div>';
      first.forEach(function (id) { out += stockRow(store, id, need); });
    } else out += '<div class="empty">先上架菜单，才知道该备什么料。</div>';
    if (rest.length) {
      out += '<details class="more-stock"><summary>其他原料（' + rest.length + ' 种）</summary>';
      rest.forEach(function (id) { out += stockRow(store, id, need); });
      out += '</details>';
    }
    out += '</div>';
    return out;
  }

  function tasksHTML() {
    var s = S();
    var out = '<div class="sec-head"><h3>今日任务</h3><span class="slots">' + (s.tasks || []).filter(function (t) { return t.done; }).length + '/' + (s.tasks || []).length + ' 完成</span></div><div class="card tasks-card">';
    (s.tasks || []).forEach(function (t) {
      var pct = Math.min(100, Math.round(t.progress / t.target * 100));
      out += '<div class="t-row ' + (t.done ? 'done' : '') + '">' +
        '<span class="t-ico">' + t.icon + '</span>' +
        '<div class="t-main"><div class="t-desc">' + esc(t.desc) + '</div>' +
        '<div class="t-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="t-prog">' + Math.min(t.progress, t.target) + ' / ' + t.target + '</div></div>' +
        '<div class="t-rew">+' + G.money(t.reward) + '<br><em>+' + t.rep.toFixed(2) + '★</em></div>' +
        '</div>';
    });
    return out + '</div>';
  }

  function staffBarHTML(store) {
    var s = S(), idx = s.stores.indexOf(store);
    var ids = Object.keys(s.staff).filter(function (id) { return s.staff[id].store === idx; });
    if (!ids.length) return '';
    var out = '<div class="onstaff"><span class="onstaff-lab">当班</span>';
    ids.forEach(function (id) {
      var c = D.STAFF_MAP[id], x = s.staff[id];
      out += '<span class="staff-chip">' + IC.avatarSVG(staffLook(id), 22) + c.name + ' ' + (x.lead ? '👑店长' : 'Lv' + x.lv) + '</span>';
    });
    return out + '</div>';
  }

  function toolsHTML() {
    var items = [
      ['recipes', '📖', '茶谱'], ['decor', '🪴', '装修'], ['staff', '👥', '员工'],
      ['branches', '🏪', '分店'], ['regulars', '📜', '故事'], ['awards', '🏆', '成就']
    ];
    var out = '<div class="tools">';
    items.forEach(function (it) { out += '<button class="tool" onclick="UI.openOverlay(\'' + it[0] + '\')"><span>' + it[1] + '</span>' + it[2] + '</button>'; });
    out += '<button class="tool" onclick="UI.startTutorial(\'full\')"><span>🎓</span>引导</button>';
    out += '<button class="tool" onclick="UI.openOverlay(\'settings\')"><span>⚙️</span>设置</button>';
    out += '</div>';
    // —— 小游戏：单独一组，不和工具栏混在一起 ——
    var ss = window.S || {}, mm = ss.mini || {};
    var got = (mm.day === ss.day) ? (mm.got || 0) : 0;
    out += '<div class="mini-group">' +
      '<div class="sec-head"><h3>小游戏</h3><span class="slots">今日零花钱 ¥' + G.fmt(got) + ' / ¥60' + (mm.best ? ' · 最高 ' + mm.best + ' 分' : '') + '</span></div>' +
      '<div class="card mini-card-wrap"><button class="mini-card" onclick="MINIGAME.open()">' +
        '<span class="mini-ic">🧋</span>' +
        '<span class="mini-txt"><b>小料合成</b><em>同级小料相碰合成 · 一路合到「大满贯」 · 10 分 = ¥1</em></span>' +
        '<span class="mini-go">开玩 →</span>' +
      '</button></div></div>';
    return out;
  }

  function renderPrep() {
    var s = S(), store = G.curStore(), d = G.today(), w = G.weather(), f = d.festival;
    var el = $('#screen');
    var storeLine = '<div class="store-line"><b>' + esc(G.storeName(store)) + '</b><span>' + D.LOC_MAP[store.locId].name + ' · Lv' + store.lv + '</span>' +
      (s.stores.length > 1 ? '<button class="link" onclick="UI.openOverlay(\'branches\')">切换驻店 ⇄</button>' : '<button class="link" onclick="UI.openOverlay(\'branches\')">开分店 →</button>') +
      '</div>';
    var seasonNote = s.flags && s.flags.seasonChanged ? '<div class="notice">🍃 换季了！过季的限定配料已经清仓，新的当季原料到货啦。</div>' : '';
    if (s.flags && s.flags.bailout) seasonNote += '<div class="notice">🤝 街坊们听说店里周转不开，凑了 ¥50 应急。「慢慢来，不着急。」</div>';
    if (s.compDays > 0) seasonNote += '<div class="notice comp">📣 街口「千杯茶饮」还在买一送一，客流被分走了一些（还剩 ' + s.compDays + ' 天，客流 ×0.85）。</div>';
    if (G.isFairDay()) seasonNote += '<div class="notice fair">🏮 今天是「老街茶会」！街坊们都来了，客流 +35%，游客更多。</div>';
    var tip = D.TIPS[(s.day - 1) % D.TIPS.length];
    var ctaRi = restockInfo(store);
    el.innerHTML = '<div class="prep">' + hudHTML() + seasonNote + storeLine +
      '<div class="banner"><span class="b-weather">' + w.icon + ' ' + w.name + '</span>' +
      '<span class="b-season">' + d.season.icon + ' ' + d.season.name + '</span>' +
      (f ? '<span class="b-fest">' + f.icon + ' ' + f.name + '</span>' : '') +
      '<span class="b-day">' + d.label + '</span></div>' +
      actHTML(store) +
      '<div class="prep-main">' +
        '<div class="prep-col">' + forecastHTML(store) + menuHTML(store) + '</div>' +
        '<div class="prep-col">' + stockHTML(store) + tasksHTML() + '</div>' +
      '</div>' +
      staffBarHTML(store) +
      toolsHTML() +
      '<p class="tip-line">💡 ' + tip + '</p>' +
      '<div class="cta-bar cta-two">' +
        '<button id="ctaRestock" class="btn basket' + (ctaRi.cnt ? ' hot' : '') + '" onclick="UI.doRestock()"><span>🧺 一键补齐</span><em>' + (ctaRi.cnt ? '¥' + G.fmt(ctaRi.total) : '已备足') + '</em></button>' +
        '<button class="btn primary big" onclick="UI.openShop()">开门营业 ☕</button>' +
      '</div>' +
      '</div>';
  }
  window.__renderPrep = renderPrep;
  window.__renderTitle = renderTitle;

  // ---------- 营业前操作 ----------
  UI.toggleMenu = function (id) {
    var r = GAME.toggleMenu(id);
    if (r && r.err) UI.toast(r.err, 'bad'); else UI.sfx('click');
    UI.render();
  };
  UI.stepPrice = function (id, dir) { GAME.stepPrice(id, dir); UI.sfx('click'); UI.render(); };
  UI.buy = function (id, qty) {
    var r = GAME.buyItem(id, qty);
    if (r && r.err) UI.toast(r.err, 'bad'); else UI.sfx('coin');
    UI.render();
  };
  UI.doRestock = function () {
    var r = GAME.oneClickRestock();
    if (r.bought) { UI.toast('补了 ' + r.bought + ' 份料，花了 ¥' + G.fmt(r.total), 'info'); UI.sfx('coin'); }
    else UI.toast('库存已经很足啦', 'info');
    UI.render();
  };
  UI.dismissTut = function () { S().flags.tut = true; G.save(); UI.render(); };
  // ---------- 翻牌转场：开门「营业中」 / 打烊翻回「休息中」 ----------
  UI.flipSign = function (mode, cb) {
    var done = function () { try { cb && cb(); } catch (e) {} };
    var el = document.getElementById('flip');
    var card = document.getElementById('flipCard');
    var cap = document.getElementById('flipCap');
    var reduce = false;
    try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!el || !card || UI._flipBusy || reduce || window.__noFlip) { done(); return; }
    UI._flipBusy = true;
    // 起始朝向：开门从「休息中」翻到「营业中」；打烊从「营业中」翻回「休息中」
    card.classList.toggle('flipped', mode === 'close');
    card.style.transition = 'none';
    void card.offsetWidth;                 // 强制回流，保证从当前那一面开始翻
    card.style.transition = '';
    el.classList.remove('hidden', 'out');
    if (cap) cap.textContent = mode === 'open' ? '开 门 营 业' : '今 日 打 烊';
    if (window.SFX) { try { SFX.play(mode === 'open' ? 'open' : 'close'); } catch (e) {} }
    setTimeout(function () {
      card.classList.toggle('flipped', mode === 'open');
      if (window.SFX) { try { SFX.play(mode === 'open' ? 'dayStart' : 'kaching'); } catch (e) {} }
    }, 240);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () {
        el.classList.add('hidden'); el.classList.remove('out');
        UI._flipBusy = false;
        done();
      }, 300);
    }, 240 + 880);
  };

  UI.openShop = function () {
    if (UI._flipBusy) return;
    UI.overlay = null;
    var store = G.curStore();
    if (!store.menu.length) { UI.toast('菜单是空的，先去茶谱上架一款茶吧', 'bad'); return; }
    var ok = 0; store.menu.forEach(function (id) { if (G.maxCups(store, id) > 0 && G.sellableNow(id)) ok++; });
    if (!ok) { UI.toast('没有一款茶备齐了料——先备料再开门吧', 'bad'); return; }
    var r = GAME.openShop();
    if (r.err) { UI.toast(r.err, 'bad'); return; }
    UI.flipSign('open', function () {
      UI.screen = 'service';
      UI.render();
    });
  };
})();

/* ---------- 打烊结算 与 故事弹窗 ---------- */
(function () {
  var D = window.D;
  function S() { return window.S; }
  function $(s, r) { return G.$(s, r); }
  function esc(s) { return G.esc(s); }

  function deltaHtml(a, b) {
    var d = b - a;
    var cls = d > 0.004 ? 'pos' : d < -0.004 ? 'neg' : 'flat';
    var txt = (d >= 0 ? '+' : '') + d.toFixed(2);
    return '<span class="delta ' + cls + '">' + txt + '</span>';
  }

  function renderClose() {
    var s = S(), r = s.lastReport;
    var el = $('#screen');
    if (!r) { UI.screen = 'prep'; renderPrepFallback(); return; }
    var d = r.weatherId ? D.WEATHER_MAP[r.weatherId] : D.WEATHERS[0];
    function neg(v) { return v > 0 ? ['−' + G.money(v), 'neg'] : ['¥0', 'flat']; }
    var rows = [
      ['营业额', '+' + G.money(r.revenue), 'pos'],
      ['小费', '+' + G.money(r.tips), 'pos'],
      ['进货支出', neg(r.purchases)[0], neg(r.purchases)[1]],
      ['员工工资', neg(r.wages)[0], neg(r.wages)[1]],
      ['房租', neg(r.rent)[0], neg(r.rent)[1]]
    ];
    if (r.branchList && r.branchList.length) {
      r.branchList.forEach(function (b) {
        rows.push(['分店净利 · ' + esc(b.name), (b.profit >= 0 ? '+' : '−') + G.money(Math.abs(b.profit)) + ' <em class="br-cups">' + b.cups + '杯</em>', b.profit >= 0 ? 'pos' : 'neg']);
      });
    }
    var rowsHtml = '';
    rows.forEach(function (x) { rowsHtml += '<div class="rp-row"><span>' + x[0] + '</span><b class="' + x[2] + '">' + x[1] + '</b></div>'; });

    var spoilHtml = '';
    if (r.spoil && r.spoil.length) spoilHtml = '<div class="spoil">🌙 隔夜损耗：' + r.spoil.map(function (x) { return x.name + ' −' + x.n; }).join('、') + '</div>';

    var tasksHtml = '';
    (r.tasks || []).forEach(function (t) {
      tasksHtml += '<div class="t-row ' + (t.done ? 'done' : '') + '"><span class="t-ico">' + t.icon + '</span>' +
        '<div class="t-main"><div class="t-desc">' + esc(t.desc) + '</div>' +
        '<div class="t-prog">' + (t.done ? '✓ 完成　+' + G.money(t.reward) + '　+' + t.rep.toFixed(2) + '★' : '未完成（' + Math.min(t.progress, t.target) + '/' + t.target + '）') + '</div></div></div>';
    });

    var storiesHtml = '';
    if (r.stories && r.stories.length) {
      storiesHtml = '<div class="card story-card"><h3>📖 今天的新故事</h3>';
      r.stories.forEach(function (st, i) {
        var reg = D.REG_MAP[st.reg], ch = reg.chapters[st.ch - 1];
        storiesHtml += '<button class="story-open" onclick="UI.showStory(\'' + st.reg + '\',' + st.ch + ')">' +
          IC.avatarSVG(reg.look, 34) + '<span><b>' + reg.name + ' · 第' + st.ch + '段</b><em>' + esc(ch.title) + '</em></span><i>阅读 →</i></button>';
      });
      storiesHtml += '</div>';
    }

    var mainHtml = '';
    if (r.mainNews && r.mainNews.length) {
      mainHtml = '<div class="card main-card"><h3>📜 今天的来信与消息</h3>';
      r.mainNews.forEach(function (m) {
        var ch = m.kind === 'letter' ? D.STORY_MAIN[m.idx] : (m.kind === 'side' ? (D.SIDE || [])[m.idx] : D.STORY_TOWN[m.idx]);
        if (!ch) return;
        var kick = m.kind === 'letter' ? '外婆的信 · 第 ' + (m.idx + 1) + ' 封' : (m.kind === 'side' ? ((ch.icon || '🎀') + ' ' + (ch.kicker || '街坊新事')) : '老街记事');
        mainHtml += '<button class="story-open main-open" onclick="UI.showMain(\'' + m.kind + '\',' + m.idx + ')">' +
          '<span class="main-ic">' + (m.kind === 'letter' ? '✉️' : (ch.icon || '📰')) + '</span>' +
          '<span><b>' + kick + '</b><em>' + esc(ch.title) + '</em></span><i>阅读 →</i></button>';
      });
      mainHtml += '</div>';
    }

    var achHtml = '';
    if (r.newAch && r.newAch.length) {
      achHtml = '<div class="card ach-new"><h3>🏆 新成就</h3><div class="ach-list">';
      r.newAch.forEach(function (a) { achHtml += '<span class="ach-pill">' + a.icon + ' ' + esc(a.name) + ' <em>+' + G.money(a.reward) + '</em></span>'; });
      achHtml += '</div></div>';
    }

    el.innerHTML = '<div class="close-screen">' +
      '<div class="hud"><div class="hud-l"><b>第 ' + r.day + ' 天</b><span class="hud-date">' + r.label + ' · ' + r.seasonName + '</span></div>' +
      '<div class="hud-r"><span class="hud-money">¥' + G.fmt(r.moneyAfter) + '</span><span class="hud-rep">' + UI.starsHTML(r.repEnd) + '<em>' + r.repEnd.toFixed(1) + '</em></span></div></div>' +
      '<div class="close-head"><div class="stamp">打 烊</div><h2>' + esc(r.storeName) + '</h2>' +
      '<p class="muted">' + d.icon + ' ' + d.name + (r.festival ? ' · ' + r.festival : '') + ' · 全店共接待 ' + r.totalOrders + ' 位客人</p></div>' +

      '<div class="close-cols"><div class="close-col">' +
      '<div class="card net-card ' + (r.net >= 0 ? '' : 'loss') + '">' +
        '<div class="net-lab">今日净利</div>' +
        '<div class="net-num">' + (r.net >= 0 ? '+' : '−') + '¥' + G.fmt(Math.abs(r.net)) + '</div>' +
        '<div class="net-sub">营业额 ' + G.money(r.revenue) + '（含小费 ' + G.money(r.tips) + '）</div>' +
        (r.perfectDay ? '<div class="perfect-badge">✅ 零差评的一天，口碑 +0.05</div>' : '') +
      '</div>' +

      '<div class="card report-card">' + rowsHtml + spoilHtml + '</div>' +
      '</div><div class="close-col">' +
      '<div class="card stats-card">' +
        '<div class="st-grid">' +
          '<div class="st"><b>' + r.served + '</b><span>出杯</span></div>' +
          '<div class="st"><b class="' + (r.wrong ? 'bad' : '') + '">' + r.wrong + '</b><span>失误</span></div>' +
          '<div class="st"><b class="' + (r.walkouts ? 'bad' : '') + '">' + r.walkouts + '</b><span>等不及走人</span></div>' +
          '<div class="st"><b>' + r.bestCombo + '</b><span>最高连击</span></div>' +
          '<div class="st"><b>' + r.perfect + '</b><span>快速出杯</span></div>' +
          '<div class="st"><b>' + r.regServed + '</b><span>熟客招待</span></div>' +
        '</div>' +
        '<div class="rep-line"><span>口碑</span> ' + r.repStart.toFixed(2) + ' → <b>' + r.repEnd.toFixed(2) + '</b> ' + deltaHtml(r.repStart, r.repEnd) + '</div>' +
        (r.shakePerfect ? '<div class="rep-line small">🌀 完美摇匀 ' + r.shakePerfect + ' 次</div>' : '') +
      '</div>' +

      '<div class="card tasks-card"><h3>今日任务</h3>' + tasksHtml + '</div>' +
      '</div></div>' +
      storiesHtml + mainHtml + achHtml +
      '<div class="cta-bar"><button class="btn primary big wide" onclick="UI.goNextDay()">新的一天 →</button></div>' +
      '</div>';
  }
  function renderPrepFallback() { UI.screen = 'prep'; UI.render(); }

  UI.showClose = function () {
    UI.flipSign('close', function () {
      UI.screen = 'close'; UI.overlay = null;
      UI.render();
    });
  };

  UI.goNextDay = function () {
    UI.sfx('click');
    GAME.nextDay();
    UI.screen = 'prep'; UI.overlay = null;
    UI.render();
  };

  // 漫画分镜弹窗（v5.0）：剧情都走这里
  UI.showStory = function (regId, ch) {
    var reg = D.REG_MAP[regId]; if (!reg) return;
    var c = reg.chapters[ch - 1]; if (!c) return;
    UI.sfx('story');
    UI.openModal('<div class="story-modal">' +
      '<div class="story-top">' + IC.avatarSVG(reg.look, 58) + '<div><h3>' + esc(reg.name) + ' · 第' + ch + '段</h3><div class="story-title">' + esc(c.title) + '</div><div class="muted small">' + esc(reg.role) + '</div></div></div>' +
      '<p class="story-text">' + esc(c.text) + '</p>' +
      '<div class="story-prog">' + '●'.repeat(ch) + '○'.repeat(4 - ch) + '　熟客故事 ' + ch + '/4</div>' +
      '<div class="modal-btns"><button class="btn primary" onclick="UI.closeModal()">我知道了</button></div>' +
      '</div>');
  };

  // ---------- 主线 / 周伯课程 / 街坊事件 弹窗 ----------
  UI.showMain = function (kind, idx) {
    if (kind === 'letter') {
      var ch = D.STORY_MAIN[idx]; if (!ch) return;
      UI.sfx('letter');
      UI.openModal('<div class="letter-paper"><div class="letter-head">✉️ 外婆的信 · 第 ' + (idx + 1) + ' 封</div><h3>' + esc(ch.title) + '</h3>' +
        '<p class="letter-text">' + esc(ch.text) + '</p><div class="letter-sign">—— 外婆</div>' +
        '<div class="modal-btns"><button class="btn primary" onclick="UI.closeModal()">我知道了</button></div></div>');
    } else if (kind === 'town') {
      var t = D.STORY_TOWN[idx]; if (!t) return;
      UI.sfx('letter');
      UI.openModal('<div class="news-paper"><div class="news-head">' + (t.icon || '📰') + ' 老街记事 · 第 ' + (idx + 1) + ' 则</div><h3>' + esc(t.title) + '</h3>' +
        '<p class="letter-text">' + esc(t.text) + '</p>' +
        '<div class="modal-btns"><button class="btn primary" onclick="UI.closeModal()">我知道了</button></div></div>');
    } else if (kind === 'side') {
      var sd = (D.SIDE || [])[idx]; if (!sd) return;
      UI.sfx('story');
      UI.openModal('<div class="news-paper"><div class="news-head">' + (sd.icon || '🎀') + ' ' + esc(sd.kicker || '街坊新事') + ' · 第 ' + (idx + 1) + ' 则</div><h3>' + esc(sd.title) + '</h3>' +
        '<p class="letter-text">' + esc(sd.text) + '</p>' +
        '<div class="modal-btns"><button class="btn primary" onclick="UI.closeModal()">我知道了</button></div></div>');
    }
  };

  UI.showBio = function (staffId) {
    var c = D.STAFF_MAP[staffId]; if (!c || !c.bio) return;
    UI.sfx('story');
    UI.openModal('<div class="story-modal">' +
      '<div class="story-top">' + IC.avatarSVG(UI.staffLook(staffId), 58) + '<div><h3>' + esc(c.name) + ' · 小传</h3><div class="story-title">' + esc(c.role) + (c.spec ? ' · ' + esc(c.spec.name) : '') + '</div><div class="muted small">' + (c.spec ? esc(c.spec.desc) : '') + '</div></div></div>' +
      '<p class="story-text">' + esc(c.bio) + '</p>' +
      '<div class="modal-btns"><button class="btn primary" onclick="UI.closeModal()">我知道了</button></div>' +
      '</div>');
  };

  UI.showLesson = function (id) {
    var ls = null; D.LESSONS.forEach(function (x) { if (x.id === id) ls = x; });
    if (!ls) { if (S().teachQueue[0] === id) S().teachQueue.shift(); return; }
    UI.sfx('lesson');
    UI.openModal('<div class="lesson-modal"><div class="lesson-top">' + IC.avatarSVG(G.zhou(), 56) +
      '<div><div class="lesson-from">' + ls.from + ' · 外婆的老伙计</div><h3>' + esc(ls.title) + '</h3></div></div>' +
      '<p class="story-text">' + esc(ls.text) + '</p>' +
      '<div class="modal-btns"><button class="btn primary" onclick="UI.acceptLesson(\'' + id + '\')">' + '我知道了' + '</button></div></div>');
  };
  UI.acceptLesson = function (id) {
    UI.closeModal();
    var s = S(), i = s.teachQueue.indexOf(id);
    if (i >= 0) s.teachQueue.splice(i, 1);
    var ls = null; D.LESSONS.forEach(function (x) { if (x.id === id) ls = x; });
    if (ls && ls.tutSel) { s.flags.tutPending = id; G.save(); UI.startTutorial(id); }
    else { G.save(); UI.render(); }
  };

  UI.showEventModal = function () {
    var s = S(), te = s.todayEvent; if (!te || te.done) return;
    var ev = GAME.eventById(te.id); if (!ev) { te.done = true; return; }
    UI.sfx('event');
    var html = '<div class="event-modal"><div class="event-ic">' + ev.icon + '</div><h3>' + esc(ev.title) + '</h3>' +
      '<p class="event-text">' + esc(ev.text) + '</p><div class="event-choices">';
    ev.choices.forEach(function (c, i) {
      html += '<button class="choice-btn" onclick="UI.pickEvent(' + i + ')">' + esc(c.label) + '</button>';
    });
    UI.openModal(html + '</div></div>');
  };
  UI.pickEvent = function (i) {
    var te = GAME.resolveEvent(i); if (!te) return;
    var ev = GAME.eventById(te.id), ch = ev.choices[i];
    UI.sfx('coin');
    UI.openModal('<div class="event-modal"><div class="event-ic">' + ev.icon + '</div><h3>' + esc(ev.title) + '</h3>' +
      '<p class="event-text">' + esc(ch.result) + '</p>' +
      (te.effTxt ? '<div class="event-eff">' + esc(te.effTxt) + '</div>' : '') +
      '<div class="modal-btns"><button class="btn primary" onclick="UI.closeModal();UI.render()">我知道了</button></div></div>');
  };

  // 渲染完成后的钩子：音频、引导、营业前的弹窗（周伯课程 → 街坊事件 → 未完成的引导）
  UI.afterRender = function () {
    if (!window.S) return;
    if (UI.tut && UI.tut.active && UI.tutSync) UI.tutSync();
    if (UI.screen === 'prep' && !UI.modal && !(UI.tut && UI.tut.active)) {
      var s = S();
      if (s.teachQueue && s.teachQueue.length) { UI.showLesson(s.teachQueue[0]); return; }
      if (s.todayEvent && !s.todayEvent.done) { UI.showEventModal(); return; }
      if (s.flags && s.flags.tutPending) { UI.startTutorial(s.flags.tutPending); }
    }
  };

  // ---------- 路由 ----------
  UI.render = function () {
    var screenEl = $('#screen');
    if (!screenEl) return;
    var prevScreen = UI._lastScreen;
    if (!window.S || UI.screen === 'title' || !window.S.stores) {
      window.__renderTitle();
    } else if (UI.screen === 'prep') {
      window.__renderPrep && window.__renderPrep();
    } else if (UI.screen === 'service') {
      window.__renderService && window.__renderService();
    } else if (UI.screen === 'close') {
      renderClose();
    }
    if (UI.overlay) { UI.renderOverlay(); } else { var o = $('#overlay'); if (o) { o.classList.add('hidden'); o.innerHTML = ''; } }
    if (prevScreen !== UI.screen) window.scrollTo(0, 0);
    UI._lastScreen = UI.screen;
    if (UI.syncAudio) UI.syncAudio();
    if (UI.afterRender) UI.afterRender();
    try { if (window.EMO) EMO.scan(document.getElementById('app')); } catch (e) {}
  };
})();
