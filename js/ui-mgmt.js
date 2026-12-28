/* 《街角茶饮铺》经营面板：茶谱/研发、装修、员工、分店、图鉴、成就、帮助、设置 */
(function () {
  var D = window.D;
  function S() { return window.S; }
  function $(s, r) { return G.$(s, r); }
  function esc(s) { return G.esc(s); }

  var TITLES = { recipes: '茶谱 · 配方', decor: '小店装修', staff: '员工', branches: '分店与地段', regulars: '故事 · 图鉴', awards: '成就与统计', help: '怎么玩', settings: '设置' };

  UI.openOverlay = function (name, arg) {
    UI.overlay = name;
    if (name === 'recipes') UI.recipeTab = arg || 'own';
    UI.sfx('click');
    UI.render();
  };
  UI.closeOverlay = function () { UI.overlay = null; UI.sfx('click'); UI.render(); };

  UI.renderOverlay = function () {
    var ov = $('#overlay'); if (!ov) return;
    var name = UI.overlay; if (!name) { ov.classList.add('hidden'); ov.innerHTML = ''; return; }
    var top = (UI._ovName === name) ? ov.scrollTop : 0;
    var html = '';
    if (name === 'recipes') html = ovRecipes();
    else if (name === 'decor') html = ovDecor();
    else if (name === 'staff') html = ovStaff();
    else if (name === 'branches') html = ovBranches();
    else if (name === 'regulars') html = ovRegulars();
    else if (name === 'awards') html = ovAwards();
    else if (name === 'help') html = ovHelp();
    else if (name === 'settings') html = ovSettings();
    ov.className = 'overlay';
    ov.innerHTML = '<div class="ov-sheet"><div class="ov-head"><h2>' + (TITLES[name] || '') + '</h2><button class="ov-close" onclick="UI.closeOverlay()">✕</button></div>' + html + '<div class="ov-foot"><button class="btn soft wide" onclick="UI.closeOverlay()">返回</button></div></div>';
    UI._ovName = name;
    ov.scrollTop = top;
  };

  function effText(e) {
    var a = [];
    if (e.flow) a.push('客流 +' + Math.round(e.flow * 100) + '%');
    if (e.pat) a.push('耐心 +' + Math.round(e.pat * 100) + '%');
    if (e.ptol) a.push('售价容忍 +' + Math.round(e.ptol * 100) + '%');
    if (e.rep) a.push('口碑获取 +' + Math.round(e.rep * 100) + '%');
    if (e.tip) a.push('小费 +' + Math.round(e.tip * 100) + '%');
    if (e.reg) a.push('熟客率 +' + Math.round(e.reg * 100) + '%');
    return a.join(' · ') || '—';
  }

  // ---------------- 茶谱 / 研发 ----------------
  function recipeCard(r, mode) {
    var s = S(), store = G.curStore();
    var cup = IC.cupSVG(r.base, r.top, r.sugar, 40);
    var head = '<div class="rc-top">' + cup + '<div class="rc-main"><div class="rc-name">' + esc(r.name) + tierTag(r) + '</div><div class="rc-parts">' + G.parts(r) + '</div>' +
      '<div class="rc-meta">成本 ¥' + G.fmt(G.cost(r)) + ' · 推荐 ¥' + G.fmt(G.recPrice(r)) + '</div></div>';
    if (mode === 'own') {
      var on = store.menu.indexOf(r.id) >= 0;
      var can = G.sellableNow(r);
      var btn = '<button class="btn tiny ' + (on ? 'soft' : 'primary') + '" ' + (!can && !on ? 'disabled' : '') + ' onclick="UI.toggleMenu(\'' + r.id + '\')">' + (on ? '已上架 ✓' : (can ? '上架' : '非当季')) + '</button>';
      return '<div class="rc-card ' + (on ? 'on' : '') + '">' + head + '<div class="rc-op">' + btn + '</div></div></div>';
    }
    var st = GAME.researchState(r.id);
    var btn2 = '';
    if (st.state === 'owned') btn2 = '<span class="owned">✓ 已掌握</span>';
    else if (st.state === 'ok') btn2 = '<button class="btn tiny primary" onclick="UI.doResearch(\'' + r.id + '\')">研发 ¥' + st.cost + '</button>';
    else btn2 = '<span class="why">' + (st.why || '') + '</span>';
    return '<div class="rc-card locked">' + head + '<div class="rc-op">' + btn2 + '</div></div></div>';
  }
  function tierTag(r) {
    if (r.tier === 'c') return ' <span class="tag loc">自创</span>';
    if (r.tier === 's') return ' <span class="tag season">' + D.SEASONS[r.season].icon + D.SEASONS[r.season].name + '季限定</span>';
    if (r.tier === 'l') return ' <span class="tag loc">' + D.LOC_MAP[r.locId].short + '店自带</span>';
    return '';
  }
  function ovRecipes() {
    var s = S(), store = G.curStore();
    var tab = UI.recipeTab;
    var owned = Object.keys(s.recipes).map(function (id) { return D.RECIPE_MAP[id]; }).sort(function (a, b) { return (ti(a.tier) - ti(b.tier)) || a.name.localeCompare(b.name); });
    function ti(t) { return t === 's' ? 4 : t === 'l' ? 5 : t; }
    var out = '<div class="ov-tabs">' +
      '<button class="ov-tab ' + (tab === 'own' ? 'on' : '') + '" onclick="UI.openOverlay(\'recipes\',\'own\')">已掌握 ' + owned.length + '</button>' +
      '<button class="ov-tab ' + (tab === 'research' ? 'on' : '') + '" onclick="UI.openOverlay(\'recipes\',\'research\')">可研发</button>' +
      '</div>';
    if (s.craft.custom) {
      var cst = GAME.customState();
      out += '<div class="custom-bar"><span>✨ 有自己的想法？自创一款招牌茶（¥150，一次买断）</span>' +
        (cst.state === 'ok' ? '<button class="btn tiny primary" onclick="UI.openCustomModal()">自创招牌</button>' : '<span class="why">' + (cst.why || '') + '</span>') + '</div>';
    }
    if (tab === 'own') {
      out += '<p class="ov-note">菜单槽位 ' + store.menu.length + ' / ' + G.menuSlots(store) + ' · 点「上架」把茶放进今日菜单（上限可去分店面板扩建）</p>';
      owned.forEach(function (r) { out += recipeCard(r, 'own'); });
    } else {
      var locked = D.RECIPES.filter(function (r) { return !s.recipes[r.id]; });
      var groups = [['1', '入门茶单'], ['2', '进阶茶单'], ['3', '招牌茶单'], ['s', '季节限定'], ['l', '地段自带']];
      out += '<p class="ov-note">口碑 ' + s.rep.toFixed(1) + '★ · 存款 ¥' + G.fmt(s.money) + ' · 研发一次买断，之后可随时上架</p>';
      groups.forEach(function (g) {
        var list = locked.filter(function (r) { return String(r.tier) === g[0]; });
        if (!list.length) return;
        out += '<div class="tier-head">' + g[1] + '（' + list.length + '）</div>';
        list.forEach(function (r) { out += recipeCard(r, 'research'); });
      });
      if (!locked.length) out += '<div class="empty big">全部配方都被你拿下了，厉害！</div>';
    }
    return out;
  }
  UI.doResearch = function (id) {
    var r = GAME.research(id);
    if (r.err) UI.toast(r.err, 'bad'); else { UI.sfx('story'); var rr = D.RECIPE_MAP[id]; UI.toast('🔬 研发成功：' + rr.name + '！记得去「已掌握」上架', 'good'); }
    UI.render();
  };

  // ---------------- 装修 ----------------
  function ovDecor() {
    var s = S(), store = G.curStore(), de = G.decorEff(store);
    var out = '<p class="ov-note">当前驻店：<b>' + esc(G.storeName(store)) + '</b>　已有 ' + store.decors.length + '/' + D.DECOR.length + ' 件</p>';
    out += '<div class="eff-sum"><b>本店加成</b><span>' + effText(de) + '</span></div>';
    out += '<div class="decor-grid">';
    D.DECOR.forEach(function (d) {
      var owned = store.decors.indexOf(d.id) >= 0;
      out += '<div class="decor-card ' + (owned ? 'owned' : '') + '">' +
        '<div class="dc-icon">' + d.icon + '</div>' +
        '<div class="dc-name">' + d.name + '</div>' +
        '<div class="dc-eff">' + effText(d.eff) + '</div>' +
        '<div class="dc-desc">' + d.desc + '</div>' +
        (owned ? '<div class="dc-owned">✓ 已布置</div>' : '<button class="btn tiny primary" onclick="UI.doDecor(\'' + d.id + '\')">¥' + d.cost + ' 买下</button>') +
        '</div>';
    });
    return out + '</div>';
  }
  UI.doDecor = function (id) {
    var r = GAME.buyDecor(id);
    if (r.err) UI.toast(r.err, 'bad'); else { UI.sfx('coin'); UI.toast('布置好了：' + D.DECOR_MAP[id].name, 'good'); }
    UI.render();
  };

  // ---------------- 员工 ----------------
  function skillStars(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
  function ovStaff() {
    var s = S();
    var out = '<p class="ov-note">员工工资按天结算。店员在营业时自动从队尾接单；<b>店长</b>负责分店自动经营（每家分店 1 位）。每店槽位 = 1 + 店铺等级。</p>';
    var hired = Object.keys(s.staff);
    out += '<div class="tier-head">已雇用（' + hired.length + '）</div>';
    if (!hired.length) out += '<div class="empty">还没有员工。雇一位帮手，忙的时候能替你分担不少。</div>';
    hired.forEach(function (id) {
      var c = D.STAFF_MAP[id], x = s.staff[id];
      var opts = '';
      s.stores.forEach(function (st, i) {
        opts += '<option value="' + i + '"' + (x.store === i ? ' selected' : '') + '>' + esc(G.storeName(st)) + (i === s.active ? '（当前）' : '') + '</option>';
      });
      var train = G.trainCost(id);
      out += '<div class="staff-row">' +
        '<div class="sr-ava">' + IC.avatarSVG(UI.staffLook(id), 40) + '</div>' +
        '<div class="sr-main">' +
          '<div class="sr-name">' + c.name + ' <span class="sr-role">' + c.role + '</span> <span class="sr-skill">' + skillStars(c.skill) + '</span> Lv' + x.lv + (x.lead ? ' <span class="tag lead">店长</span>' : '') + '</div>' +
          '<div class="sr-meta">每 ' + G.staffSpeed(id).toFixed(1) + ' 秒出 1 杯 · 准确 ' + Math.round(G.staffAcc(id) * 100) + '% · 日薪 ¥' + G.fmt(G.wageOf(id)) + (x.lead ? ' · 店长加成 +' + Math.round((G.managerMult(id) - 1) * 100) + '%' : '') + '</div>' +
          (c.spec ? '<div class="sr-spec">✦ 特长 · ' + c.spec.name + '：' + c.spec.desc + '</div>' : '') +
          (c.leadBonus ? '<div class="sr-spec">✧ 店长型 · 当店长时管理加成额外 +' + Math.round(c.leadBonus * 100) + '%</div>' : '') +
          '<div class="sr-ops">' +
            '<select class="mini-select" onchange="UI.onAssign(this,\'' + id + '\')">' + opts + '</select>' +
            (x.store !== s.active && !x.lead ? '<button class="btn tiny" onclick="UI.setLead(\'' + id + '\')">设为店长</button>' : '') +
            (x.lead ? '<button class="btn tiny" onclick="UI.unlead(\'' + id + '\')">卸任店长</button>' : '') +
            (c.bio ? '<button class="btn tiny" onclick="UI.showBio(\'' + id + '\')">📖 小传</button>' : '') + (train != null ? '<button class="btn tiny" onclick="UI.train(\'' + id + '\')">培训 ¥' + train + '</button>' : '<span class="tag">满级</span>') +
            '<button class="btn tiny ghost" onclick="UI.fire(\'' + id + '\')">解雇</button>' +
          '</div>' +
        '</div></div>';
    });
    out += '<div class="tier-head">招聘（口碑达标即可雇）</div>';
    D.STAFF.forEach(function (c) {
      if (s.staff[c.id]) return;
      var canRep = s.rep >= c.reqRep, canMoney = s.money >= c.hire;
      out += '<div class="staff-row cand">' +
        '<div class="sr-ava">' + IC.avatarSVG(UI.staffLook(c.id), 40) + '</div>' +
        '<div class="sr-main">' +
          '<div class="sr-name">' + c.name + ' <span class="sr-role">' + c.role + '</span> <span class="sr-skill">' + skillStars(c.skill) + '</span></div>' +
          '<div class="sr-meta">每 ' + c.speed.toFixed(1) + ' 秒出 1 杯 · 准确 ' + Math.round(c.acc * 100) + '% · 日薪 ¥' + c.wage + (c.reqRep ? ' · 需口碑 ' + c.reqRep.toFixed(1) + '★' : '') + '</div>' +
          '<div class="sr-desc">' + c.desc + '</div>' +
          (c.spec ? '<div class="sr-spec">✦ 特长 · ' + c.spec.name + '：' + c.spec.desc + '</div>' : '') +
          (c.leadBonus ? '<div class="sr-spec">✧ 店长型 · 当店长时管理加成额外 +' + Math.round(c.leadBonus * 100) + '%</div>' : '') +
        '</div>' +
        (canRep && canMoney
          ? '<button class="btn tiny primary" onclick="UI.hire(\'' + c.id + '\')">雇用 ¥' + c.hire + '</button>'
          : '<span class="why">' + (!canRep ? '口碑不足' : '钱不够') + '</span>') +
        '</div>';
    });
    return out;
  }
  UI.onAssign = function (el, id) {
    var idx = Number(el.value);
    var x = S().staff[id];
    if (x && x.lead && x.store === idx) { return; }   // 本来就是这家店的店长：别把店长给选没了
    var r = GAME.assignStaff(id, idx, false);
    if (r && r.err) UI.toast(r.err, 'bad'); else UI.sfx('click');
    UI.render();
  };
  UI.setBranchLead = function (idx, id) {
    if (!id) return;
    var r = GAME.assignStaff(id, idx, true);
    if (r && r.err) UI.toast(r.err, 'bad'); else UI.toast(D.STAFF_MAP[id].name + ' 上任「' + G.storeName(S().stores[idx]) + '」的店长', 'good');
    UI.render();
  };
  UI.setLead = function (id) {
    var s = S(), x = s.staff[id]; if (!x) return;
    var r = GAME.assignStaff(id, x.store, true);
    if (r && r.err) UI.toast(r.err, 'bad'); else UI.toast(D.STAFF_MAP[id].name + ' 上任店长', 'good');
    UI.render();
  };
  UI.unlead = function (id) { GAME.unlead(id); UI.render(); };
  UI.train = function (id) {
    var r = GAME.trainStaff(id);
    if (r && r.err) UI.toast(r.err, 'bad'); else { UI.sfx('story'); UI.toast(D.STAFF_MAP[id].name + ' 升到了 Lv' + S().staff[id].lv, 'good'); }
    UI.render();
  };
  UI.hire = function (id) {
    var r = GAME.hireStaff(id);
    if (r && r.err) UI.toast(r.err, 'bad'); else { UI.sfx('coin'); UI.toast('欢迎 ' + D.STAFF_MAP[id].name + ' 加入小店～', 'good'); }
    UI.render();
  };
  UI.fire = function (id) {
    UI.confirmModal('解雇 ' + D.STAFF_MAP[id].name + '？', '解雇后不退还雇用费，当天的工资照付。', '解雇', function () { GAME.fireStaff(id); UI.toast('已解雇', 'info'); UI.render(); });
  };

  // ---------------- 分店 ----------------
  function mixChips(loc) {
    var out = '';
    D.ARCH_IDS.forEach(function (a) { if ((loc.weights[a] || 0) >= 0.08) out += '<span class="mix-chip">' + UI.ARCH_EMOJI[a] + ' ' + D.ARCHS[a].name + ' ' + Math.round(loc.weights[a] * 100) + '%</span>'; });
    return out;
  }
  function leadOf(storeIdx) {
    var s = S(), id = null;
    Object.keys(s.staff).forEach(function (k) { if (s.staff[k].lead && s.staff[k].store === storeIdx) id = k; });
    return id;
  }
  function ovBranches() {
    var s = S();
    var out = '<p class="ov-note">你可以在一家店<b>亲自驻店</b>（实时出杯），其余分店由店长<b>自动经营</b>，每天打烊时结算净利。</p>';
    out += '<div class="tier-head">现有店铺（' + s.stores.length + '）</div>';
    s.stores.forEach(function (st, idx) {
      var loc = D.LOC_MAP[st.locId];
      var isActive = idx === s.active;
      var upCost = st.lv === 1 ? 900 : st.lv === 2 ? 2800 : null;
      out += '<div class="branch-card ' + (isActive ? 'active' : '') + '">';
      out += '<div class="bc-head"><b>' + esc(G.storeName(st)) + '</b><span class="bc-loc">' + loc.name + ' · Lv' + st.lv + '</span>' + (isActive ? '<span class="tag cur">当前驻店</span>' : '<span class="tag branch">分店</span>') + '</div>';
      if (isActive) {
        out += '<div class="bc-line">菜单槽位 ' + st.menu.length + '/' + G.menuSlots(st) + ' · 员工槽位 ' + GAME.assignedCount(idx) + '/' + G.staffSlots(st) + ' · 装修 ' + st.decors.length + ' 件</div>';
        out += '<div class="bc-line">菜单、定价、备料在营业前界面管理。</div>';
      } else {
        var br = G.calcBranch(st);
        var lead = leadOf(idx);
        out += '<div class="bc-grid">' +
          '<div><em>预计客流</em><b>' + Math.round(br.demand) + '</b></div>' +
          '<div><em>产能上限</em><b>' + Math.round(br.cap) + '</b></div>' +
          '<div><em>出品</em><b>' + br.cups + ' 杯</b></div>' +
          '<div><em>日均价</em><b>¥' + G.fmt(br.avgPrice) + '</b></div>' +
          '<div><em>营收</em><b>¥' + G.fmt(br.revenue) + '</b></div>' +
          '<div><em>原料</em><b>−¥' + G.fmt(br.cost) + '</b></div>' +
          '<div><em>工资</em><b>−¥' + G.fmt(br.wage) + '</b></div>' +
          '<div><em>租金</em><b>−¥' + G.fmt(br.rent) + '</b></div>' +
          '</div>';
        out += '<div class="bc-profit ' + (br.profit >= 0 ? 'pos' : 'neg') + '">预计日净利 <b>' + (br.profit >= 0 ? '+' : '−') + '¥' + G.fmt(Math.abs(br.profit)) + '</b></div>';
        out += '<div class="bc-line">自动菜单（按主轴）：' + br.menu.map(function (id) { return '<span class="mini-tag">' + D.RECIPE_MAP[id].name + '</span>'; }).join('') + '</div>';
        out += '<div class="bc-line">主轴：<span class="focus-row">';
        G.FOCUSES.forEach(function (f) {
          out += '<button class="chip mini' + ((st.focus || 'classic') === f.id ? ' on' : '') + '" onclick="UI.setFocus(' + idx + ',\'' + f.id + '\')">' + f.icon + ' ' + f.name + '</button>';
        });
        out += '</span></div>';
        var lopts = '<option value="">（无店长）</option>';
        Object.keys(s.staff).forEach(function (id) {
          var stf = s.staff[id];
          if (stf.lead && id !== lead) return;
          lopts += '<option value="' + id + '"' + (id === lead ? ' selected' : '') + '>' + D.STAFF_MAP[id].name + (D.STAFF_MAP[id].spec ? ' · ' + D.STAFF_MAP[id].spec.name : '') + '</option>';
        });
        out += '<div class="bc-line bc-lead">店长：<select class="mini-select" onchange="UI.setBranchLead(' + idx + ', this.value)">' + lopts + '</select>' +
          (lead ? ' <span class="muted">加成 +' + Math.round((G.managerMult(lead) - 1) * 100) + '%</span>' : ' <span class="bad">无店长！尽快指派</span>') + '</div>';
      }
      out += '<div class="bc-ops">' +
        (upCost != null ? '<button class="btn tiny" onclick="UI.upgrade(' + idx + ')">扩建 Lv' + (st.lv + 1) + ' ¥' + upCost + '</button>' : '<span class="tag">已满级</span>') +
        (!isActive ? '<button class="btn tiny primary" onclick="UI.switchStore(' + idx + ')">去这家店驻店</button>' : '') +
        '</div></div>';
    });

    out += '<div class="tier-head">新地段</div>';
    GAME.locsAvailable().forEach(function (loc) {
      var st = GAME.openBranchState(loc.id);
      var extra = D.RECIPES.filter(function (r) { return r.tier === 'l' && r.locId === loc.id; }).map(function (r) { return r.name; });
      out += '<div class="loc-card">' +
        '<div class="lc-head"><b>' + loc.name + '</b><span class="lc-meta">基础客流 ' + loc.baseFlow + ' · 租金 ¥' + loc.rent + '/天</span></div>' +
        '<div class="lc-desc">' + loc.desc + '</div>' +
        '<div class="lc-mix">' + mixChips(loc) + '</div>' +
        '<div class="lc-line">耐心 ×' + loc.patMod.toFixed(2) + ' · 小费 ×' + loc.tipMod.toFixed(2) + (extra.length ? ' · 自带配方「' + extra.join('」「') + '」' : '') + '</div>' +
        (st.state === 'ok'
          ? '<button class="btn primary loc-open" onclick="UI.askOpenBranch(\'' + loc.id + '\')">在这里开店 ¥' + loc.cost + '</button>'
          : '<span class="why">' + st.why + '</span>') +
        '</div>';
    });
    return out;
  }
  UI.setFocus = function (idx, f) { var s = S(); s.stores[idx].focus = f; G.save(); UI.sfx('click'); UI.render(); };
  UI.upgrade = function (idx) {
    var r = GAME.upgradeStore(idx);
    if (r && r.err) UI.toast(r.err, 'bad'); else { UI.sfx('coin'); UI.toast('店面扩建完成！菜单与员工槽位 +1', 'good'); }
    UI.render();
  };
  UI.switchStore = function (idx) {
    GAME.switchStore(idx);
    UI.overlay = null;
    UI.screen = 'prep';
    UI.toast('今天在这家店驻店：' + G.storeName(G.curStore()), 'info');
    UI.render();
  };
  UI.askOpenBranch = function (locId) {
    var s = S(), loc = D.LOC_MAP[locId];
    var cands = Object.keys(s.staff).filter(function (id) { return !s.staff[id].lead; });
    var html = '<h3>开新店：' + loc.name + '</h3><p class="modal-text">开店费 <b>¥' + loc.cost + '</b>。选一位员工当店长，新店会自动经营。</p>';
    if (!cands.length) html += '<p class="warn-txt">没有可当店长的员工——先去「员工」雇一位吧。</p>';
    else {
      html += '<div class="pick-leads">';
      cands.forEach(function (id) {
        var c = D.STAFF_MAP[id];
        html += '<label class="lead-opt"><input type="radio" name="leadPick" value="' + id + '"' + (id === cands[0] ? ' checked' : '') + '> ' + IC.avatarSVG(UI.staffLook(id), 26) + ' ' + c.name + '（Lv' + s.staff[id].lv + '，店长加成 +' + Math.round((G.managerMult(id) - 1) * 100) + '%）</label>';
      });
      html += '</div>';
    }
    html += '<div class="modal-btns"><button class="btn" onclick="UI.closeModal()">再想想</button>' + (cands.length ? '<button class="btn primary" onclick="UI.confirmOpenBranch(\'' + locId + '\')">交钱开张</button>' : '') + '</div>';
    UI.openModal(html);
  };
  UI.confirmOpenBranch = function (locId) {
    var sel = document.querySelector('input[name="leadPick"]:checked');
    if (!sel) { UI.toast('先选一位店长', 'bad'); return; }
    var r = GAME.openBranch(locId, sel.value);
    UI.closeModal();
    if (r && r.err) { UI.toast(r.err, 'bad'); return; }
    UI.sfx('story');
    UI.toast('🏪 新店开张！' + D.LOC_MAP[locId].name + ' 分店已交给店长', 'good');
    UI.render();
  };

  // ---------------- 熟客图鉴 ----------------
  function ovRegulars() {
    var s = S();
    var tab = UI.storyTab || 'main';
    var out = '<div class="ov-tabs">' +
      '<button class="ov-tab ' + (tab === 'main' ? 'on' : '') + '" onclick="UI.storyTab=\'main\';UI.renderOverlay()">主线 · ' + (s.mainCh + s.townCh + (s.sideCh || 0)) + '/' + (D.STORY_MAIN.length + D.STORY_TOWN.length + (D.SIDE ? D.SIDE.length : 0)) + '</button>' +
      '<button class="ov-tab ' + (tab === 'reg' ? 'on' : '') + '" onclick="UI.storyTab=\'reg\';UI.renderOverlay()">熟客 · ' + Object.keys(s.regulars).filter(function (k) { return s.regulars[k].chapter >= 4; }).length + '/10</button>' +
      '</div>';
    if (tab === 'main') {
      out += '<p class="ov-note">「外婆的信」在打烊后按里程碑送到；「老街记事」是这条街上发生的大事。未解锁的会提示条件。</p>';
      out += '<div class="tier-head">✉️ 外婆的信（' + s.mainCh + '/' + D.STORY_MAIN.length + '）</div>';
      D.STORY_MAIN.forEach(function (ch, i) {
        if (i < s.mainCh) {
          out += '<details class="chap letter-item"><summary><span class="chap-no">第' + (i + 1) + '封</span>' + esc(ch.title) + '</summary><p class="letter-text">' + esc(ch.text) + '</p></details>';
        } else if (i === s.mainCh) {
          out += '<div class="chap locked"><span class="chap-no">第' + (i + 1) + '封</span> 🔒 ' + esc(ch.hint || '继续营业') + '</div>';
        } else {
          out += '<div class="chap locked dim"><span class="chap-no">第' + (i + 1) + '封</span> ……</div>';
        }
      });
      out += '<div class="tier-head">📰 老街记事（' + s.townCh + '/' + D.STORY_TOWN.length + '）</div>';
      D.STORY_TOWN.forEach(function (ch, i) {
        if (i < s.townCh) {
          out += '<details class="chap town-item"><summary><span class="chap-no">' + (ch.icon || '📰') + '</span>' + esc(ch.title) + '</summary><p class="letter-text">' + esc(ch.text) + '</p></details>';
        } else if (i === s.townCh) {
          out += '<div class="chap locked"><span class="chap-no">' + (ch.icon || '📰') + '</span> 🔒 ' + esc(ch.hint || '继续营业') + '</div>';
        } else {
          out += '<div class="chap locked dim"><span class="chap-no">…</span> ……</div>';
        }
      });
      var sideArr = D.SIDE || [], sideN = s.sideCh || 0;
      out += '<div class="tier-head">🎀 街角同好会 · 终章（' + sideN + '/' + sideArr.length + '）</div>';
      sideArr.forEach(function (ch, i) {
        if (i < sideN) {
          out += '<details class="chap side-item"><summary><span class="chap-no">' + (ch.icon || '🎀') + '</span>' + esc(ch.title) + '</summary><p class="letter-text">' + esc(ch.text) + '</p><button class="link" onclick="UI.showMain(\'side\',' + i + ')">看漫画版 →</button></details>';
        } else if (i === sideN) {
          out += '<div class="chap locked"><span class="chap-no">' + (ch.icon || '🎀') + '</span> 🔒 ' + esc(ch.hint || '继续营业') + '</div>';
        } else {
          out += '<div class="chap locked dim"><span class="chap-no">…</span> ……</div>';
        }
      });
      return out;
    }
    var done = Object.keys(s.regulars).filter(function (k) { return s.regulars[k].chapter >= 4; }).length;
    out += '<p class="ov-note">熟客口味固定，做对「老样子」就 +1 次招待。累计 1 / 4 / 8 / 13 次解锁四段故事。已完结 <b>' + done + '/10</b> 位。</p>';
    D.REGULARS.forEach(function (reg) {
      var rs = s.regulars[reg.id];
      var r = D.RECIPE_MAP[reg.usual];
      var loc = D.LOC_MAP[reg.locId];
      var iceN = D.REG_ICE[reg.id] ? D.ICE_MAP[D.REG_ICE[reg.id]].name : '';
      out += '<div class="reg-card ' + (rs.met ? '' : 'unmet') + '">' +
        '<div class="reg-head">' + IC.avatarSVG(reg.look, 52) +
          '<div class="reg-info"><div class="reg-name">' + esc(reg.name) + ' <span class="reg-full">' + esc(reg.full) + '</span> ' + (rs.chapter >= 4 ? '<span class="tag friend">老友</span>' : '') + '</div>' +
          '<div class="reg-role">' + esc(reg.role) + ' · 常驻「' + loc.short + '」</div>' +
          '<div class="reg-usual">' + IC.cupSVG(r.base, r.top, r.sugar, 26) + '<span>老样子：<b>' + esc(r.name) + '</b>（' + G.parts(r) + (iceN ? ' · ' + iceN : '') + '）</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="reg-prog"><div class="reg-bar"><i style="width:' + Math.min(100, Math.round(rs.served / 13 * 100)) + '%"></i></div><span>已招待 ' + rs.served + ' 次</span></div>';
      reg.chapters.forEach(function (c, i) {
        if (rs.chapter > i) {
          out += '<details class="chap"><summary><span class="chap-no">第' + (i + 1) + '段</span>' + esc(c.title) + '</summary><p>' + esc(c.text) + '</p></details>';
        } else {
          var needMore = Math.max(0, c.at - rs.served);
          out += '<div class="chap locked"><span class="chap-no">第' + (i + 1) + '段</span> 🔒 再招待 ' + needMore + ' 次解锁</div>';
        }
      });
      if (rs.chapter >= 4) out += '<div class="friend-note">💚 老朋友：来店小费 +30%，故事已完结</div>';
      out += '</div>';
    });
    return out;
  }

  // ---------------- 自创招牌 ----------------
  UI.prop = { base: null, top: null, sugar: null, name: '' };
  UI.openCustomModal = function () {
    UI.prop = { base: 'b_jasmine', top: 't_pearl', sugar: 's50', name: '' };
    UI.renderCustomModal();
  };
  UI.renderCustomModal = function () {
    var p = UI.prop;
    var bases = D.BASES.filter(function (b) { return !b.season; });
    var tops = D.TOPS.filter(function (t) { return !t.season; });
    var r = { base: p.base, top: p.top, sugar: p.sugar };
    var cost = G.cost(r), rec = G.recPrice(r);
    var h = '<h3>✨ 自创招牌</h3><p class="modal-text">选一个搭配，起个名字。研发费 ¥150，之后永久在你家菜单里。</p>';
    h += '<div class="cu-preview">' + IC.cupSVG(p.base, p.top, p.sugar, 44) + '<div><b>' + (p.name ? esc(p.name) : '（还没起名）') + '</b><div class="muted small">' + D.BASE_MAP[p.base].name + ' + ' + D.TOP_MAP[p.top].name + ' + ' + D.SUGAR_MAP[p.sugar].name + '</div><div class="muted small">成本 ¥' + G.fmt(cost) + ' · 推荐价 ¥' + G.fmt(rec) + '</div></div></div>';
    h += '<div class="cu-lab">名字</div><input id="cuName" class="text-input" maxlength="8" placeholder="2–8 个字，比如「槐花暮雪」" value="' + esc(p.name) + '" oninput="UI.prop.name=this.value">';
    h += '<div class="cu-lab">茶底</div><div class="cu-row">' + bases.map(function (b) { return '<button class="chip mini' + (p.base === b.id ? ' on' : '') + '" onclick="UI.setProp(\'base\',\'' + b.id + '\')">' + b.name + '</button>'; }).join('') + '</div>';
    h += '<div class="cu-lab">配料</div><div class="cu-row">' + tops.map(function (t) { return '<button class="chip mini' + (p.top === t.id ? ' on' : '') + '" onclick="UI.setProp(\'top\',\'' + t.id + '\')">' + t.name + '</button>'; }).join('') + '</div>';
    h += '<div class="cu-lab">糖度</div><div class="cu-row">' + D.SUGARS.map(function (sg) { return '<button class="chip mini' + (p.sugar === sg.id ? ' on' : '') + '" onclick="UI.setProp(\'sugar\',\'' + sg.id + '\')">' + sg.name + '</button>'; }).join('') + '</div>';
    h += '<div class="modal-btns"><button class="btn" onclick="UI.closeModal()">再想想</button><button class="btn primary" onclick="UI.confirmCustom()">交 ¥150 · 上招牌</button></div>';
    UI.openModal(h);
  };
  UI.setProp = function (k, v) {
    var inp = document.getElementById('cuName'); if (inp) UI.prop.name = inp.value;
    UI.prop[k] = v; UI.sfx('pick', 1); UI.renderCustomModal();
  };
  UI.confirmCustom = function () {
    var inp = document.getElementById('cuName'); if (inp) UI.prop.name = inp.value;
    var res = GAME.createCustom(UI.prop);
    if (res.err) { UI.toast(res.err, 'bad'); return; }
    UI.closeModal(); UI.sfx('ach');
    UI.toast('✨ 招牌挂上了：' + res.recipe.name + '！去「已掌握」上架吧', 'good');
    UI.overlay = 'recipes'; UI.recipeTab = 'own';
    UI.render();
  };

  // ---------------- 成就 ----------------
  function ovAwards() {
    var s = S(), stt = s.stats;
    var got = Object.keys(s.ach).length;
    var out = '<div class="stat-block">' +
      '<div><em>营业天数</em><b>' + stt.daysClosed + '</b></div>' +
      '<div><em>累计出杯</em><b>' + stt.cups + '</b></div>' +
      '<div><em>累计营业额</em><b>¥' + G.fmt(stt.revenue) + '</b></div>' +
      '<div><em>最高日营业额</em><b>¥' + G.fmt(stt.bestDay) + '</b></div>' +
      '<div><em>最高连击</em><b>' + stt.bestCombo + '</b></div>' +
      '<div><em>完美摇匀</em><b>' + (stt.perfectShakes || 0) + '</b></div>' +
      '<div><em>门店数</em><b>' + s.stores.length + '</b></div>' +
      '<div><em>掌握配方</em><b>' + Object.keys(s.recipes).length + '</b></div>' +
      '<div><em>员工</em><b>' + Object.keys(s.staff).length + '</b></div>' +
      '<div><em>熟客完结</em><b>' + Object.keys(s.regulars).filter(function (k) { return s.regulars[k].chapter >= 4; }).length + '/10</b></div>' +
      '<div><em>现存款</em><b>¥' + G.fmt(s.money) + '</b></div>' +
      '</div>';
    out += '<div class="tier-head">成就（' + got + '/' + D.ACHIEVEMENTS.length + '）</div><div class="ach-grid">';
    D.ACHIEVEMENTS.forEach(function (a) {
      var ok = !!s.ach[a.id];
      out += '<div class="ach-card ' + (ok ? 'got' : '') + '"><div class="ach-ico">' + a.icon + '</div><div class="ach-main"><b>' + a.name + '</b><span>' + a.desc + '</span></div><em>' + (ok ? '✓' : '+¥' + a.reward) + '</em></div>';
    });
    return out + '</div>';
  }

  // ---------------- 帮助 / 设置 ----------------
  function ovHelp() {
    return '<div class="help">' +
      '<h3>目标</h3><p>白手起家经营一家街角茶饮铺：白天限时出杯，打烊后算账、进货、定价、研发，攒钱开店，把招牌挂到城市每个角落。没有倒闭结局，放心慢慢玩。</p>' +
      '<h3>一天的流程</h3><p><b>营业前</b>：看天气/节日/客流预测、看街坊事件 → 上架菜单、调价、备料 → 开门。<b>营业中</b>：客人排队进场，按气泡上的点单选料 → 出杯。<b>打烊</b>：看账本、领任务奖励、读外婆的信与熟客故事 → 新的一天。</p>' +
      '<h3>手艺是一点点学的</h3><p>第一天只学「茶底 → 配料 → 糖度 → 递出」。之后周伯会按日子教你新本事：<b>冰度</b>（第 2 天）、<b>雪克</b>（第 4 天：按住按钮，指针进绿区再松手＝完美摇匀，小费更多）、<b>封盖 + 插吸管</b>（第 8 天）、<b>双份配料 ×2</b>（第 12 天）、<b>自创招牌</b>（陈老师故事后，茶谱里 ¥150 自己搭一款茶）。</p>' +
      '<h3>出杯与连击</h3><p>点客人卡片可切换要招呼的人；库存为 0 的料不会出现在制作台。连续做对有连击，连击越高小费越多。客人耐心过半时出杯算「快速出杯」，额外加口碑和任务进度。「没摇开」「洒了半杯」会少拿小费。</p>' +
      '<h3>定价</h3><p>每款茶有推荐价。高于推荐价 15% 会掉客流、掉耐心；低于 85% 反而涨客流（薄利多销）。</p>' +
      '<h3>熟客与主线</h3><p>10 位熟客各有固定口味与 4 段小故事（累计 1/4/8/13 次解锁），只在常驻地段出现。主线有两份：打烊后按里程碑送到的「外婆的信」，和这条街上发生的大事「老街记事」——都在「故事」面板回看。</p>' +
      '<h3>街坊事件</h3><p>早上开门前，偶尔会遇到街坊的小事（橘猫、躲雨的人、挑刺的客人……），二选一，有后果。选完就过去了，但街坊会记得。</p>' +
      '<h3>员工与分店</h3><p>店员营业时自动从队尾接单（每十几秒一杯，可能出错）。分店需要指派<b>店长</b>才能开，按「主轴偏好」自动选菜单、自动经营，每天打烊结算净利。可以在分店面板切换驻店。</p>' +
      '<h3>季节与节日</h3><p>一年 12 个月每月 30 天，3 月 1 日春分开局。换季时过季配料清仓；季节限定配方只在当季可研发、可上架。节日当天客流与客群都会变化。</p>' +
      '<h3>快捷键（电脑）</h3><p>Q W E R T Y U I O 选茶底；A S D F G H J K L 选配料；1 2 3 4 5 选糖度；Z X C V 选冰度（热饮/去冰/少冰/正常冰）；按住回车雪克、松手出杯；空格清空。</p>' +
      '</div>';
  }
  function ovSettings() {
    var s = S();
    return '<div class="settings">' +
      '<div class="set-row"><span>音效</span><button class="btn tiny ' + (s.settings.sound ? 'primary' : '') + '" onclick="UI.toggleSound()">' + (s.settings.sound ? '开' : '关') + '</button></div>' +
      '<div class="set-row"><span>背景音乐</span><button class="btn tiny ' + (s.settings.music ? 'primary' : '') + '" onclick="UI.toggleMusic()">' + (s.settings.music ? '开' : '关') + '</button></div>' +
      '<div class="set-row"><span>新手引导</span><button class="btn tiny" onclick="UI.replayTutorial()">跟着周伯再走一遍</button></div>' +
      '<div class="set-row"><span>玩法说明</span><button class="btn tiny" onclick="UI.openOverlay(\'help\')">查看</button></div>' +
      '<div class="set-row"><span>重新开始</span><button class="btn tiny ghost" onclick="UI.askReset()">清空存档</button></div>' +
      '<p class="ov-note">《街角茶饮铺》v2.0 · 单页离线游戏 · 存档保存在本机浏览器。</p>' +
      '</div>';
  }
  UI.toggleMusic = function () { var s = S(); s.settings.music = !s.settings.music; G.save(); UI.render(); };
  UI.replayTutorial = function () { UI.overlay = null; UI.screen = UI.screen === 'title' ? 'prep' : UI.screen; UI.startTutorial('full'); UI.render(); };
  UI.toggleSound = function () { var s = S(); s.settings.sound = !s.settings.sound; G.save(); UI.render(); };
  UI.askReset = function () {
    UI.confirmModal('清空存档，重新开始？', '现在这家店（第 ' + S().day + ' 天）会被清空，而且<b>没法找回</b>。', '清空重来', function () {
      G.wipe(); UI.overlay = null; UI.screen = 'title'; UI.pendingSave = null; UI.render(); UI.toast('存档已清空', 'info');
    });
  };
})();
