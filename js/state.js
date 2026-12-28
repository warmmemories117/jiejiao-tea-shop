/* 《街角茶饮铺》状态与数值核心 */
(function () {
  var D = window.D;
  var D_ = window.D;

  // —— 索引表 ——
  D.BASE_MAP = {}; D.BASES.forEach(function (x) { D.BASE_MAP[x.id] = x; });
  D.TOP_MAP = {}; D.TOPS.forEach(function (x) { D.TOP_MAP[x.id] = x; });
  D.SUGAR_MAP = {}; D.SUGARS.forEach(function (x) { D.SUGAR_MAP[x.id] = x; });
  D.RECIPE_MAP = {}; D.RECIPES.forEach(function (x) { D.RECIPE_MAP[x.id] = x; });
  D.LOC_MAP = {}; D.LOCS.forEach(function (x) { D.LOC_MAP[x.id] = x; });
  D.DECOR_MAP = {}; D.DECOR.forEach(function (x) { D.DECOR_MAP[x.id] = x; });
  D.STAFF_MAP = {}; D.STAFF.forEach(function (x) { D.STAFF_MAP[x.id] = x; });
  D.REG_MAP = {}; D.REGULARS.forEach(function (x) { D.REG_MAP[x.id] = x; });
  D.WEATHER_MAP = {}; D.WEATHERS.forEach(function (x) { D.WEATHER_MAP[x.id] = x; });
  D.ACH_MAP = {}; D.ACHIEVEMENTS.forEach(function (x) { D.ACH_MAP[x.id] = x; });

  var G = window.G = {};
  var SAVE_KEY = 'tea_shop_save_v1';

  // —— 小工具 ——
  G.$ = function (sel, root) { return (root || document).querySelector(sel); };
  G.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  G.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  G.r1 = function (v) { return Math.round(v * 10) / 10; };
  G.r2 = function (v) { return Math.round(v * 100) / 100; };
  G.rand = function (a, b) { return a + Math.random() * (b - a); };
  G.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  G.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  G.fmt = function (n) { var v = Math.round(n * 10) / 10; return (v % 1 === 0) ? String(v) : v.toFixed(1); };
  G.money = function (n) { return '¥' + G.fmt(n); };
  G.pct = function (x) { return Math.round(x * 100) + '%'; };

  // —— 配方 ——
  G.cost = function (r) {
    if (typeof r === 'string') r = D.RECIPE_MAP[r];
    return G.r1(D.BASE_MAP[r.base].cost + D.TOP_MAP[r.top].cost);
  };
  G.recPrice = function (r) {
    if (typeof r === 'string') r = D.RECIPE_MAP[r];
    var c = D.BASE_MAP[r.base].cost + D.TOP_MAP[r.top].cost;
    var bonus = (D.TIER_PREMIUM && D.TIER_PREMIUM[r.tier]) || 0;   // 越「招牌」的配方溢价越高
    return Math.ceil((c * 3.2 + bonus) * 2) / 2;
  };
  G.parts = function (r) {
    if (typeof r === 'string') r = D.RECIPE_MAP[r];
    return D.BASE_MAP[r.base].name + ' + ' + D.TOP_MAP[r.top].name + ' + ' + D.SUGAR_MAP[r.sugar].name;
  };
  G.isSeasonal = function (r) { return !!r.season; };
  G.sellableNow = function (r) {
    if (typeof r === 'string') r = D.RECIPE_MAP[r];
    if (r.season) return r.season === G.seasonId();
    return true;
  };

  // —— 日期 ——
  G.dateInfo = function (day) {
    var d = (day || 1) - 1;
    var mIdx = Math.floor(d / D.DAYS_PER_MONTH);         // 0 = 3月
    var dom = d % D.DAYS_PER_MONTH + 1;
    var month = (2 + mIdx) % 12 + 1;
    var year = 1 + Math.floor((2 + mIdx) / 12);
    var seasonId = G.seasonOfMonth(month);
    var fest = null;
    for (var i = 0; i < D.FESTIVALS.length; i++) { if (D.FESTIVALS[i].month === month && D.FESTIVALS[i].day === dom) { fest = D.FESTIVALS[i]; break; } }
    return { day: day || 1, month: month, dom: dom, year: year, seasonId: seasonId, season: D.SEASONS[seasonId], festival: fest, label: month + '月' + dom + '日' };
  };
  G.seasonOfMonth = function (m) {
    if (m >= 3 && m <= 5) return 'spring';
    if (m >= 6 && m <= 8) return 'summer';
    if (m >= 9 && m <= 11) return 'autumn';
    return 'winter';
  };
  G.seasonId = function () { return G.dateInfo(S.day).seasonId; };
  G.today = function () { return G.dateInfo(S.day); };
  G.weather = function () { return D.WEATHER_MAP[S.weatherId] || D.WEATHERS[0]; };
  G.festival = function () { return G.today().festival; };

  G.rollWeather = function () {
    var s = G.seasonId();
    var table = {
      spring: ['sunny', 'cloudy', 'breeze', 'breeze', 'rain', 'rain', 'sunny'],
      summer: ['sunny', 'sunny', 'hot', 'hot', 'rain', 'rain', 'breeze'],
      autumn: ['sunny', 'sunny', 'cloudy', 'breeze', 'breeze', 'rain', 'cloudy'],
      winter: ['sunny', 'cloudy', 'cloudy', 'cold', 'cold', 'rain', 'sunny']
    }[s];
    return G.pick(table);
  };

  // 客群权重（含节日加权）
  // 当班员工的「特长」加成（如可馨怡的二次元引力）
  G.specMult = function (store) {
    var m = {};
    try {
      if (!window.S) return m;
      var idx = window.S.stores.indexOf(store);
      Object.keys(window.S.staff).forEach(function (id) {
        var x = window.S.staff[id]; if (x.store !== idx) return;
        var c = D.STAFF_MAP[id]; if (!c || !c.spec) return;
        var k = c.spec.key; m[k] = (m[k] || 1) * c.spec.mult;
      });
    } catch (e) {}
    return m;
  };
  // 今日活动（只对今天驻店的这家店生效）
  G.actOf = function (store) {
    try {
      var s = window.S; if (!s || !s.todayAct) return null;
      if (s.stores.indexOf(store) !== s.active) return null;
      return D.ACT_MAP[s.todayAct] || null;
    } catch (e) { return null; }
  };
  G.mixFor = function (store, fest) {
    var loc = D.LOC_MAP[store.locId];
    var w = {}, sum = 0;
    var fair = G.isFairDay();
    var sp = G.specMult(store), act = G.actOf(store);
    D.ARCH_IDS.forEach(function (a) {
      var v = loc.weights[a] || 0;
      if (a === 'otaku') v = 0;                           // 二次元：平时没有，靠「引力」或联动带进来
      if (fest && fest.mix && fest.mix[a]) v *= fest.mix[a];
      if (fair) { if (a === 'visitor') v *= 1.6; if (a === 'student') v *= 1.15; }
      if (sp[a] && sp[a] !== 1) v *= sp[a];
      if (act) {
        if (act.elder && a === 'elder') v *= act.elder;
        if (act.visitor && a === 'visitor') v *= act.visitor;
        if (act.nightowl && a === 'nightowl') v *= act.nightowl;
      }
      w[a] = v; sum += v;
    });
    var ot = 0;
    if (sp.otaku > 1) ot += 0.16 * sp.otaku;              // COS 店员当班
    if (act && act.otaku) ot += act.otaku;                 // 联动 / 贴纸活动
    if (ot > 0) { w.otaku = ot; sum += ot; }
    if (sum <= 0) { D.ARCH_IDS.forEach(function (a) { w[a] = 1 / D.ARCH_IDS.length; }); return w; }
    D.ARCH_IDS.forEach(function (a) { w[a] = (w[a] || 0) / sum; });
    return w;
  };

  // 配方对客群的吸引力（0.25 ~ 1.5）
  G.appeal = function (r, arch) {
    if (typeof r === 'string') r = D.RECIPE_MAP[r];
    var a = 0.8, s = r.sugar;
    if (s === 's0') { if (arch === 'elder') a += 0.5; if (arch === 'office') a += 0.3; if (arch === 'kid') a -= 0.4; if (arch === 'student') a -= 0.2; }
    if (s === 's30') { if (arch === 'elder') a += 0.4; if (arch === 'office') a += 0.25; if (arch === 'kid') a -= 0.2; }
    if (s === 's50') { if (arch === 'visitor' || arch === 'student' || arch === 'office') a += 0.15; }
    if (s === 's70') { if (arch === 'student' || arch === 'kid' || arch === 'nightowl') a += 0.3; if (arch === 'elder' || arch === 'office') a -= 0.2; }
    if (s === 's100') { if (arch === 'kid') a += 0.5; if (arch === 'student') a += 0.2; if (arch === 'elder' || arch === 'office') a -= 0.4; }
    if (arch === 'elder' && ['b_black', 'b_oolong', 'b_puer', 'b_jasmine', 'b_white', 'b_osmanthus'].indexOf(r.base) >= 0) a += 0.25;
    if (arch === 'office' && ['b_coldbrew', 'b_matcha', 'b_roast', 'b_white'].indexOf(r.base) >= 0) a += 0.25;
    if (arch === 'nightowl' && ['b_coldbrew', 'b_roast', 'b_matcha', 'b_oolong'].indexOf(r.base) >= 0) a += 0.2;
    if (arch === 'student' && ['b_peach', 'b_matcha', 'b_osmanthus'].indexOf(r.base) >= 0) a += 0.15;
    if (arch === 'kid' && ['b_peach', 'b_black'].indexOf(r.base) >= 0) a += 0.15;
    if (arch === 'visitor' && ['b_osmanthus', 'b_peach', 'b_matcha', 'b_jasmine'].indexOf(r.base) >= 0) a += 0.2;
    if (arch === 'student' && ['t_pearl', 't_coconut', 't_sago', 't_pudding', 't_mochi', 't_taro'].indexOf(r.top) >= 0) a += 0.25;
    if (arch === 'office' && ['t_konjac', 't_oat', 't_milkfoam', 't_cheese'].indexOf(r.top) >= 0) a += 0.15;
    if (arch === 'elder' && ['t_grass', 't_oat', 't_redbean', 't_aloe'].indexOf(r.top) >= 0) a += 0.25;
    if (arch === 'elder' && ['t_cheese', 't_konjac', 't_sago'].indexOf(r.top) >= 0) a -= 0.15;
    if (arch === 'kid' && ['t_pudding', 't_mochi', 't_pearl', 't_sago', 't_taro'].indexOf(r.top) >= 0) a += 0.3;
    if (arch === 'nightowl' && ['t_cheese', 't_konjac', 't_pearl', 't_pudding'].indexOf(r.top) >= 0) a += 0.2;
    if (arch === 'visitor' && ['t_jelly', 't_sakura', 't_berry', 't_chestnut', 't_pear', 't_pearl', 't_milkfoam'].indexOf(r.top) >= 0) a += 0.25;
    if (arch === 'otaku') {
      if (s === 's50' || s === 's70') a += 0.25;
      if (['t_milkfoam', 't_cheese', 't_mochi', 't_pudding', 't_sakura', 't_taro'].indexOf(r.top) >= 0) a += 0.3;
      if (['b_matcha', 'b_peach', 'b_osmanthus', 'b_coldbrew'].indexOf(r.base) >= 0) a += 0.25;
      if (r.season) a += 0.2;
    }
    if (D.TOP_MAP[r.top].season) a += 0.2;
    return G.clamp(a, 0.25, 1.5);
  };

  // 售价系数（相对推荐价）
  G.priceFactor = function (price, rec) {
    var ratio = price / rec;
    if (ratio <= 0.85) return 1.18;
    if (ratio <= 1.00) return 1.05;
    if (ratio <= 1.15) return 0.95;
    if (ratio <= 1.30) return 0.70;
    if (ratio <= 1.50) return 0.40;
    return 0.15;
  };
  G.pricePatience = function (price, r) { // 定价对耐心的影响
    var ratio = price / G.recPrice(r);
    if (ratio > 1.15) return 0.85;
    if (ratio <= 0.85) return 1.05;
    return 1.0;
  };

  // —— 当前状态 ——
  var S = window.S = null;

  G.curStore = function () { return S.stores[S.active] || S.stores[0]; };
  G.locOf = function (store) { return D.LOC_MAP[store.locId]; };
  G.decorEff = function (store) {
    var e = { flow: 0, pat: 0, ptol: 0, rep: 0, tip: 0, reg: 0 };
    (store.decors || []).forEach(function (id) {
      var d = D.DECOR_MAP[id]; if (!d) return;
      Object.keys(d.eff).forEach(function (k) { e[k] += d.eff[k]; });
    });
    return e;
  };
  G.lvFlow = function (store) { return 1 + ((store.lv || 1) - 1) * 0.12; };
  G.menuSlots = function (store) { return 4 + ((store.lv || 1) - 1) * 2; };
  G.staffSlots = function (store) { return 1 + (store.lv || 1); };
  G.repFactor = function () { return 0.75 + S.rep * 0.35; };
  G.storeName = function (store) { return store.name || D.LOC_MAP[store.locId].short + '店'; };
  G.managerMult = function (st) {
    if (!st) return 1;
    // 参数可以是员工 id，也可以是 { id, lv } 或员工状态对象（用工牌反查）
    var id = (typeof st === 'string') ? st : st.id;
    var lv = (typeof st === 'object' && st.lv) ? st.lv : 1;
    if (!id) {
      try {
        var ss = window.S && window.S.staff;
        Object.keys(ss || {}).forEach(function (k) { if (ss[k] === st) { id = k; lv = ss[k].lv || 1; } });
      } catch (e) {}
    }
    var c = D.STAFF_MAP[id]; if (!c) return 1;
    return 1 + 0.10 + c.skill * 0.05 + ((lv || 1) - 1) * 0.03 + (c.leadBonus || 0); // 基础 + 培训 + 店长型额外
  };

  // 菜单整体契合度（0.3 ~ 1.5）
  G.menuFit = function (store) {
    var mix = G.mixFor(store, G.festival());
    var menu = (store.menu || []).filter(function (id) { return D.RECIPE_MAP[id]; });
    if (!menu.length) return 0.6;
    var total = 0;
    D.ARCH_IDS.forEach(function (a) {
      var sum = 0; menu.forEach(function (id) { sum += G.appeal(id, a); });
      total += (mix[a] || 0) * (sum / menu.length);
    });
    return total;
  };

  // 客流需求估计（未含随机浮动）
  G.demandFor = function (store) {
    var loc = D.LOC_MAP[store.locId];
    var w = G.weather(), s = G.today().season, f = G.festival();
    var de = G.decorEff(store);
    var menu = (store.menu || []).filter(function (id) { return D.RECIPE_MAP[id] && G.sellableNow(id); });
    var pf = 1;
    if (menu.length) {
      var sum = 0;
      menu.forEach(function (id) { sum += G.priceFactor(G.priceOf(store, id), G.recPrice(id)); });
      pf = sum / menu.length;
    }
    var d = loc.baseFlow * w.flow * s.flow * (f ? f.flow : 1) * G.repFactor() * (1 + de.flow) * G.lvFlow(store) * pf;
    if (S.compDays > 0) d *= 0.85;
    if (G.isFairDay()) d *= 1.35;
    var act = G.actOf(store); if (act && act.flow) d *= act.flow;
    return d;
  };
  G.forecast = function (store) {
    var raw = G.demandFor(store);
    var n = Math.min(40, raw);
    return { n: n, lo: Math.max(3, Math.round(n * 0.88)), hi: Math.min(40, Math.round(n * 1.12)), capped: raw > 40, mix: G.mixFor(store, G.festival()) };
  };
  G.priceOf = function (store, recipeId) {
    var v = store.prices && store.prices[recipeId];
    return v != null ? v : G.recPrice(recipeId);
  };

  // 库存
  G.stockOf = function (store, itemId) { return (store.stock && store.stock[itemId]) || 0; };
  G.maxCups = function (store, recipeId) {
    var r = D.RECIPE_MAP[recipeId]; if (!r) return 0;
    return Math.min(G.stockOf(store, r.base), G.stockOf(store, r.top));
  };
  G.menuReview = function (store, recipeId) {
    var r = D.RECIPE_MAP[recipeId];
    var mix = G.mixFor(store, G.festival());
    var ap = 0; D.ARCH_IDS.forEach(function (a) { ap += (mix[a] || 0) * G.appeal(r, a); });
    var score = ap * G.priceFactor(G.priceOf(store, recipeId), G.recPrice(r));
    if (score >= 1.05) return { tag: '热销', cls: 'hot' };
    if (score >= 0.85) return { tag: '不错', cls: 'good' };
    if (score >= 0.62) return { tag: '一般', cls: 'mid' };
    return { tag: '偏冷', cls: 'cold' };
  };

  // —— 分店（被动经营） ——
  G.focusScore = function (r, focus) {
    if (typeof r === 'string') r = D.RECIPE_MAP[r];
    var s = 0;
    var sug = D.SUGAR_MAP[r.sugar].v;
    var creamy = ['t_freshmilk', 't_milkfoam', 't_cheese'].indexOf(r.top) >= 0;
    var classicBase = ['b_black', 'b_oolong', 'b_jasmine', 'b_puer', 'b_white', 'b_osmanthus'].indexOf(r.base) >= 0;
    var lightBase = ['b_green', 'b_white', 'b_jasmine', 'b_coldbrew', 'b_matcha'].indexOf(r.base) >= 0;
    var lightTop = ['t_aloe', 't_konjac', 't_grass', 't_oat', 't_sago'].indexOf(r.top) >= 0;
    var sweetTop = ['t_pearl', 't_pudding', 't_taro', 't_mochi', 't_redbean', 't_coconut'].indexOf(r.top) >= 0;
    if (focus === 'classic') { if (classicBase) s += 1; if (sug <= 50) s += 0.4; if (['t_pearl', 't_coconut', 't_grass', 't_redbean', 't_oat', 't_jelly', 't_freshmilk'].indexOf(r.top) >= 0) s += 0.6; }
    if (focus === 'sweet') { if (sug >= 70) s += 1; if (sweetTop) s += 0.7; if (creamy) s += 0.3; }
    if (focus === 'light') { if (sug <= 30) s += 1; if (lightBase) s += 0.4; if (lightTop) s += 0.6; }
    if (focus === 'creamy') { if (creamy) s += 1.2; if (sug >= 30 && sug <= 70) s += 0.3; if (['b_matcha', 'b_black', 'b_roast', 'b_osmanthus', 'b_peach'].indexOf(r.base) >= 0) s += 0.4; }
    if (focus === 'season') { if (r.season) s += 1.6; if (D.TOP_MAP[r.top].season) s += 0.8; if (['t_jelly', 't_sakura', 't_berry', 't_chestnut', 't_pear'].indexOf(r.top) >= 0) s += 0.3; }
    return 0.7 + s; // 0.7 ~ 2.7
  };
  G.FOCUSES = [
    { id: 'classic', name: '经典', icon: '🍵' },
    { id: 'sweet',   name: '甜系', icon: '🍬' },
    { id: 'light',   name: '清爽', icon: '🌿' },
    { id: 'creamy',  name: '奶香', icon: '🥛' },
    { id: 'season',  name: '季节', icon: '🌸' }
  ];
  G.branchMenu = function (store) {
    var loc = D.LOC_MAP[store.locId];
    var mix = G.mixFor(store, null);
    var slots = 3 + ((store.lv || 1) - 1);
    var list = Object.keys(S.recipes).filter(function (id) { return G.sellableNow(id); }).map(function (id) {
      var r = D.RECIPE_MAP[id];
      var ap = 0; D.ARCH_IDS.forEach(function (a) { ap += mix[a] * G.appeal(r, a); });
      return { id: id, score: ap * G.focusScore(r, store.focus || 'classic') };
    });
    list.sort(function (a, b) { return b.score - a.score; });
    return list.slice(0, slots).map(function (x) { return x.id; });
  };
  G.calcBranch = function (store) {
    var loc = D.LOC_MAP[store.locId];
    var w = G.weather(), s = G.today().season, f = G.festival();
    var de = G.decorEff(store);
    var menu = G.branchMenu(store);
    var mix = G.mixFor(store, null);
    var fit = 0.6;
    if (menu.length) {
      var t = 0;
      D.ARCH_IDS.forEach(function (a) { var sum = 0; menu.forEach(function (id) { sum += G.appeal(id, a); }); t += mix[a] * (sum / menu.length); });
      fit = t;
    }
    var leadSt = null;
    Object.keys(S.staff).forEach(function (id) { var x = S.staff[id]; if (x.lead && x.store === S.stores.indexOf(store)) leadSt = { id: id, lv: x.lv }; });
    var leadMult = leadSt ? G.managerMult(leadSt) : 0.45;
    var demandRaw = loc.baseFlow * w.flow * s.flow * (f ? f.flow : 1) * G.repFactor() * (1 + de.flow) * G.lvFlow(store) * G.clamp(0.5 + fit * 0.55, 0.5, 1.25) * leadMult;
    if (S.compDays > 0) demandRaw *= 0.85;
    if (G.isFairDay()) demandRaw *= 1.35;
    var cap = 0, wage = 0;
    Object.keys(S.staff).forEach(function (id) {
      var x = S.staff[id];
      if (x.store !== S.stores.indexOf(store)) return;
      var c = D.STAFF_MAP[id]; var lv = x.lv || 1;
      cap += 22 + c.skill * 6 + (lv - 1) * 5;
      wage += G.wageOf(id);
    });
    var cups = Math.min(Math.round(demandRaw), Math.round(cap));
    var avgPrice = 0, avgCost = 0;
    if (menu.length) {
      menu.forEach(function (id) { avgPrice += G.recPrice(id); avgCost += G.cost(id); });
      avgPrice /= menu.length; avgCost /= menu.length;
    }
    var rev = cups * avgPrice, cost = cups * avgCost;
    var rent = loc.rent;
    return { menu: menu, demand: demandRaw, cap: cap, cups: cups, avgPrice: avgPrice, avgCost: avgCost, revenue: rev, cost: cost, wage: wage, rent: rent, profit: rev - cost - wage - rent, fit: fit };
  };

  G.wageOf = function (staffId) {
    var c = D.STAFF_MAP[staffId]; var x = S.staff[staffId];
    if (!c || !x) return 0;
    return Math.round(c.wage * (1 + ((x.lv || 1) - 1) * 0.2) * 10) / 10;
  };
  G.staffSpeed = function (staffId) {
    var c = D.STAFF_MAP[staffId]; var x = S.staff[staffId];
    var lv = (x && x.lv) || 1;
    return c.speed * Math.pow(0.85, lv - 1);
  };
  G.staffAcc = function (staffId) {
    var c = D.STAFF_MAP[staffId]; var x = S.staff[staffId];
    var lv = (x && x.lv) || 1;
    return Math.min(0.98, c.acc + (lv - 1) * 0.03);
  };
  G.trainCost = function (staffId) {
    var x = S.staff[staffId]; var lv = (x && x.lv) || 1;
    if (lv >= 3) return null;
    return lv === 1 ? 100 : 260;
  };

  // —— 新游戏 ——
  G.newGame = function (name) {
    S = window.S = {
      v: 1,
      name: (name || '一叶茶铺').slice(0, 10),
      day: 1,
      money: 200,
      rep: 1.0,
      active: 0,
      weatherId: 'sunny',
      stores: [],
      recipes: {},
      regulars: {},
      staff: {},
      ach: {},
      stats: { cups: 0, revenue: 0, bestDay: 0, bestCombo: 0, wrong: 0, walkouts: 0, branchesOpened: 0, festivals: 0, daysClosed: 0, perfectDays: 0, seasonsSeen: {}, tips: 0, stories: 0 },
      tasks: [],
      lastReport: null,
      history: [],
      settings: { sound: true, music: true },
      flags: { intro: false, tutDone: false, tutPending: null },
      craft: { ice: false, shake: false, finish: false, double: false, custom: false },
      mainCh: 0, townCh: 0, sideCh: 0, customRecipes: [],
      teachQueue: [], mainQueue: [], storyQueue: [],
      compDays: 0, fairDay: 0,
      todayAct: null,
      eventLog: [], todayEvent: null,
      log: []
    };
    ['r_jasmine_pearl', 'r_black_coconut', 'r_oolong_grass', 'r_osmanthus_milkfoam'].forEach(function (id) { S.recipes[id] = true; });
    D.REGULARS.forEach(function (r) { S.regulars[r.id] = { served: 0, chapter: 0, met: false }; });
    var st = G.makeStore('loc_corner', S.name);
    st.menu = ['r_jasmine_pearl', 'r_black_coconut', 'r_oolong_grass', 'r_osmanthus_milkfoam'];
    st.prices = {};
    st.menu.forEach(function (id) { st.prices[id] = G.recPrice(id); });
    st.stock = { b_jasmine: 8, b_black: 8, b_oolong: 6, b_osmanthus: 4, t_pearl: 8, t_coconut: 8, t_grass: 6, t_milkfoam: 4 };
    S.stores.push(st);
    S.weatherId = G.rollWeather();
    G.registerCustom();
    window.GAME.startNewDay(true);
    return S;
  };
  G.makeStore = function (locId, name) {
    return { id: 's' + Date.now().toString(36) + Math.floor(Math.random() * 999), locId: locId, name: name || '', lv: 1, openedDay: S ? S.day : 1, menu: [], prices: {}, stock: {}, decors: [], lead: null, focus: 'classic', manual: false };
  };

  // —— 存档 ——
  G.save = function () {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); return true; } catch (e) { return false; }
  };
  G.load = function () {
    try {
      var raw = localStorage.getItem(SAVE_KEY); if (!raw) return null;
      var s = JSON.parse(raw); if (!s || !s.stores || !s.stores.length) return null;
      window.S = s;
      // 补字段
      if (!s.stats.seasonsSeen) s.stats.seasonsSeen = {};
      if (s.stats.perfectShakes == null) s.stats.perfectShakes = 0;
      if (!s.settings) s.settings = { sound: true };
      if (s.settings.music == null) s.settings.music = true;
      if (!s.flags) s.flags = {};
      if (s.flags.tutDone == null) s.flags.tutDone = true;   // 老存档默认已过教学
      if (s.flags.tutPending === undefined) s.flags.tutPending = null;
      if (!s.craft) s.craft = { ice: false, shake: false, finish: false, double: false, custom: false };
      if (s.mainCh == null) s.mainCh = 0;
      if (s.townCh == null) s.townCh = 0;
      if (s.sideCh == null) s.sideCh = 0;
      if (!s.customRecipes) s.customRecipes = [];
      if (!s.teachQueue) s.teachQueue = [];
      if (!s.mainQueue) s.mainQueue = [];
      if (!s.storyQueue) s.storyQueue = [];
      if (s.compDays == null) s.compDays = 0;
      if (s.fairDay == null) s.fairDay = 0;
      if (!s.eventLog) s.eventLog = [];
      if (s.todayEvent === undefined) s.todayEvent = null;
      S = window.S;
      G.registerCustom();
      return s;
    } catch (e) { return null; }
  };
  // 自创配方：注册进运行时数据表（D.RECIPES / D.RECIPE_MAP），读档时重放
  G.registerCustom = function () {
    var s = window.S; if (!s || !s.customRecipes) return;
    s.customRecipes.forEach(function (r) {
      if (D.RECIPE_MAP[r.id]) return;
      D.RECIPE_MAP[r.id] = r;
      D.RECIPES.push(r);
    });
  };
  G.zhou = function () { return { bg: D.ZHOU_LOOK.bg, hair: D.ZHOU_LOOK.hair, style: D.ZHOU_LOOK.style, acc: D.ZHOU_LOOK.acc, cloth: D.ZHOU_LOOK.cloth }; };
  // 节日 / 特殊日（茶会）客流
  G.isFairDay = function () { return window.S && window.S.fairDay === window.S.day; };
  G.iceName = function (id) { return D.ICE_MAP[id] ? D.ICE_MAP[id].name : ''; };

  G.hasSave = function () { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } };
  G.wipe = function () { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} window.S = null; S = null; };
})();
