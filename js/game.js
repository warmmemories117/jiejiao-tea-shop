/* 《街角茶饮铺》游戏流程：日循环、任务、实时营业引擎、结算、成长操作 */
window.GAME = (function () {
  var D = window.D;
  var GAME = {};                 // 先建局部对象，最后 return 给 window.GAME
  var SV = window.SV = null;

  function S() { return window.S; }
  var REG_ARCH = { reg_po: 'elder', reg_xiaoman: 'student', reg_ali: 'office', reg_chen: 'elder', reg_doudou: 'kid', reg_zhou: 'nightowl', reg_gu: 'elder', reg_zhe: 'office', reg_jiang: 'office', reg_he: 'visitor' };
  var ARCH_LOOK = {
    student: { bg: '#E2EDD3', cloth: '#7FA05A', accs: ['clip', 'none', 'headphone'] },
    office: { bg: '#DCE4EE', cloth: '#5B7DB1', accs: ['glasses', 'none', 'phone'] },
    elder: { bg: '#EEE4D0', cloth: '#B08D57', accs: ['glasses', 'none', 'scarf'] },
    kid: { bg: '#F7E3E8', cloth: '#E8A0B4', accs: ['cap', 'none', 'clip'] },
    nightowl: { bg: '#E3DEF0', cloth: '#7B6BA8', accs: ['headphone', 'glasses', 'cap'] },
    visitor: { bg: '#F5E4D2', cloth: '#D98E5A', accs: ['phone', 'none', 'cap'] },
    otaku: { bg: '#EDE3F5', cloth: '#8E7CC3', accs: ['headphone', 'clip', 'glasses'] }
  };
  var TASK_REP = 0.025;
  var QUALITY = {
    perfect: { tip: 1.15, rep: 1.0, extraRep: 0.002, fast: true,  label: '完美摇匀' },
    good:    { tip: 1.0,  rep: 1.0, fast: true,  label: '摇匀' },
    weak:    { tip: 0.5,  rep: 0.5, fast: false, label: '没摇开' },
    over:    { tip: 0.25, rep: 0.0, fast: false, label: '洒了半杯' }
  };
  function r3(v) { return Math.round(G.clamp(v, 0.5, 5) * 1000) / 1000; }

  // ================= 日期推进 =================
  GAME.startNewDay = function (first) {
    var s = S();
    s.flags.bailout = false;
    if (!first && s.money < 20) { s.money = G.r1(s.money + 50); s.flags.bailout = true; }
    s.stats.seasonsSeen[G.seasonId()] = true;
    s.todayAct = null;
    s.stores.forEach(function (st) { st.today = { purchases: 0 }; });
    s.tasks = GAME.genTasks();
    GAME.checkLessons();
    GAME.rollEvent(first);
    G.save();
  };

  // 周伯的手艺课：条件达成即解锁新动作并排队教学
  GAME.checkLessons = function () {
    var s = S();
    D.LESSONS.forEach(function (ls) {
      if (s.craft[ls.key]) return;
      var ok = false; try { ok = ls.check(s); } catch (e) { ok = false; }
      if (ok) { s.craft[ls.key] = true; s.teachQueue.push(ls.id); }
    });
  };

  // 街坊小事件：每天 42% 概率，教学日 / 前两天不弹
  GAME.rollEvent = function (first) {
    var s = S();
    s.todayEvent = null;
    if (first || s.day <= 2) return;
    if (s.teachQueue.length || s.flags.tutPending) return;
    if (Math.random() > 0.42) return;
    var pool = D.EVENTS.filter(function (e) {
      if (s.eventLog.indexOf(e.id) >= 0) return false;
      if (e.cond) { try { return !!e.cond(s, { weatherId: s.weatherId }); } catch (err) { return false; } }
      return e.weight > 0;
    });
    if (!pool.length) { s.eventLog = []; pool = D.EVENTS.filter(function (e) { return !e.cond && e.weight > 0; }); }
    if (!pool.length) return;
    var total = 0; pool.forEach(function (e) { total += Math.max(1, e.weight); });
    var r = Math.random() * total, acc = 0, chosen = pool[0];
    for (var i = 0; i < pool.length; i++) { acc += Math.max(1, pool[i].weight); if (r <= acc) { chosen = pool[i]; break; } }
    s.todayEvent = { id: chosen.id, done: false, choice: -1, result: null, effTxt: null };
    s.eventLog.push(chosen.id);
    if (s.eventLog.length > 8) s.eventLog.shift();
  };

  GAME.eventById = function (id) { for (var i = 0; i < D.EVENTS.length; i++) if (D.EVENTS[i].id === id) return D.EVENTS[i]; return null; };

  // 玩家做出选择，应用效果并返回结果
  GAME.resolveEvent = function (idx) {
    var s = S(), te = s.todayEvent;
    if (!te || te.done) return null;
    var ev = GAME.eventById(te.id); if (!ev) return null;
    var ch = ev.choices[idx]; if (!ch) return null;
    var eff = ch.eff || {}, txt = [];
    if (eff.money) { s.money = G.r1(s.money + eff.money); txt.push((eff.money > 0 ? '+' : '−') + '¥' + Math.abs(eff.money)); }
    if (eff.rep) { s.rep = Math.round(G.clamp(s.rep + eff.rep, 0.5, 5) * 1000) / 1000; txt.push('口碑 ' + (eff.rep > 0 ? '+' : '') + eff.rep.toFixed(2)); }
    if (eff.stock) {
      var st0 = s.stores[s.active];
      Object.keys(eff.stock).forEach(function (k) { st0.stock[k] = (st0.stock[k] || 0) + eff.stock[k]; });
      txt.push('原料已入库');
    }
    if (eff.randomStock) {
      var st1 = s.stores[s.active];
      var kind = eff.randomStock.kind === 'base' ? D.BASES : D.TOPS.filter(function (t) { return !t.season; });
      var it = G.pick(kind);
      st1.stock[it.id] = (st1.stock[it.id] || 0) + eff.randomStock.n;
      txt.push(it.name + ' +' + eff.randomStock.n);
    }
    te.done = true; te.choice = idx; te.result = ch.result; te.effTxt = txt.join(' · ');
    G.save();
    return te;
  };

  GAME.nextDay = function () {
    var s = S();
    var prevSeason = G.seasonId();
    s.flags.seasonChanged = false;
    s.day++;
    s.lastReport = null;
    s.weatherId = G.rollWeather();
    var nowSeason = G.seasonId();
    if (nowSeason !== prevSeason) {
      // 季节变了：过季配料清仓
      s.stores.forEach(function (st) {
        Object.keys(st.stock || {}).forEach(function (k) {
          var t = D.TOP_MAP[k];
          if (t && t.season && t.season !== nowSeason) st.stock[k] = 0;
        });
      });
      s.flags.seasonChanged = true;
    }
    GAME.startNewDay(false);
    G.save();
  };

  // ================= 每日任务 =================
  GAME.genTasks = function () {
    var s = S(), store = G.curStore(), f = G.forecast(store), day = s.day;
    var F = f.n;
    var menu = (store.menu || []).slice();
    var avgP = 0; menu.forEach(function (id) { avgP += G.priceOf(store, id); }); if (menu.length) avgP /= menu.length;
    var tasks = [];

    // 1. 出杯
    var t1 = Math.max(5, Math.round(F * 0.65));
    tasks.push({ id: 'serve', type: 'serve', target: t1, progress: 0, done: false, reward: Math.round(20 + t1 * 2.6), rep: TASK_REP, icon: '🥤', desc: '出杯 ' + t1 + ' 杯' });

    // 2. 快速出杯
    var t2 = Math.max(3, Math.round(F * 0.32));
    tasks.push({ id: 'perfect', type: 'perfect', target: t2, progress: 0, done: false, reward: Math.round(25 + t2 * 3.2), rep: TASK_REP, icon: '⚡', desc: '快速出杯 ' + t2 + ' 次（客人耐心过半）' });

    // 3. 轮换任务
    var rot = ['combo', 'revenue', 'recipe', 'nomistake', 'regular', 'shake'];
    var pick = null, start = (day - 1) % rot.length;
    for (var i = 0; i < rot.length && !pick; i++) {
      var type = rot[(start + i) % rot.length];
      if (type === 'combo') {
        var n = 5 + Math.min(18, Math.floor(day / 4) * 2);
        pick = { id: 'combo', type: 'combo', target: n, progress: 0, done: false, reward: Math.round(40 + day * 1.6), rep: TASK_REP, icon: '🔥', desc: '最高连击达到 ' + n };
      } else if (type === 'revenue' && avgP > 0) {
        var r = Math.max(30, Math.ceil(F * avgP * 0.7 / 10) * 10);
        pick = { id: 'revenue', type: 'revenue', target: r, progress: 0, done: false, reward: Math.round(30 + r * 0.12), rep: TASK_REP, icon: '💰', desc: '今日营业额达到 ¥' + r };
      } else if (type === 'recipe' && menu.length) {
        var best = menu.slice().sort(function (a, b) { return (D.RECIPE_MAP[b].tier > D.RECIPE_MAP[a].tier ? 1 : -1); })[0];
        var rn = Math.max(2, Math.round(F * 0.25));
        pick = { id: 'recipe', type: 'recipe', meta: { recipeId: best }, target: rn, progress: 0, done: false, reward: Math.round(30 + rn * 5), rep: TASK_REP, icon: '🧋', desc: '卖出「' + D.RECIPE_MAP[best].name + '」' + rn + ' 杯' };
      } else if (type === 'nomistake') {
        var nn = Math.max(4, Math.round(F * 0.4));
        pick = { id: 'nomistake', type: 'nomistake', target: nn, progress: 0, done: false, reward: Math.round(30 + nn * 3.5), rep: TASK_REP, icon: '✅', desc: '零失误完成 ' + nn + ' 杯' };
      } else if (type === 'regular') {
        var hasReg = D.REGULARS.some(function (rg) { return rg.locId === store.locId && day >= rg.fromDay && s.regulars[rg.id].chapter < 4 && menu.indexOf(rg.usual) >= 0; });
        if (hasReg) pick = { id: 'regular', type: 'regular', target: 2, progress: 0, done: false, reward: 60 + day * 2, rep: 0.04, icon: '🤝', desc: '招待熟客 2 次' };
      } else if (type === 'shake' && s.craft.shake) {
        var sn = Math.max(2, Math.round(F * 0.28));
        pick = { id: 'shake', type: 'shake', target: sn, progress: 0, done: false, reward: Math.round(30 + sn * 4), rep: TASK_REP, icon: '🌀', desc: '完美摇匀 ' + sn + ' 次（绿区松手）' };
      }
    }
    if (!pick) {
      var n2 = 5;
      pick = { id: 'combo', type: 'combo', target: n2, progress: 0, done: false, reward: 45, rep: TASK_REP, icon: '🔥', desc: '最高连击达到 ' + n2 };
    }
    tasks.push(pick);
    return tasks;
  };

  GAME.taskAdd = function (type, amount, meta) {
    var s = S();
    (s.tasks || []).forEach(function (t) {
      if (t.type !== type || t.done) return;
      if (type === 'combo') { if (amount > t.progress) t.progress = amount; }
      else if (type === 'recipe') { if (meta && meta.recipeId && meta.recipeId === t.meta.recipeId) t.progress += amount; }
      else t.progress += amount;
      if (t.progress >= t.target) { t.progress = t.target; t.done = true; }
    });
  };

  // ================= 开门营业 =================
  GAME.openShop = function () {
    var s = S(), store = G.curStore();
    if (!store.menu.length) return { err: '还没有上架任何茶饮呢' };
    var actNow = G.actOf(store);
    if (actNow && actNow.cost) {
      if (s.money < actNow.cost) return { err: '办活动还差 ¥' + G.fmt(G.r1(actNow.cost - s.money)) + '，先取消活动或攒攒钱' };
      s.money = G.r1(s.money - actNow.cost);
    }
    var f = G.forecast(store);
    var de = G.decorEff(store);
    var N = Math.max(1, Math.round(f.n * G.rand(0.9, 1.1)));

    // 熟客
    var regOrders = [];
    D.REGULARS.forEach(function (reg) {
      var rs = s.regulars[reg.id];
      if (reg.locId !== store.locId) return;
      if (s.day < reg.fromDay) return;
      if (store.menu.indexOf(reg.usual) < 0) return;
      if (G.maxCups(store, reg.usual) <= 0) return;
      var ch = rs.chapter >= 4 ? 0.28 : reg.chance * (1 + (de.reg || 0));
      if (Math.random() < ch) regOrders.push(reg);
    });
    N = Math.min(40, Math.max(N, regOrders.length));

    var mix = G.mixFor(store, G.festival());
    var orders = [];
    var uid = 1;
    regOrders.forEach(function (reg) {
      var arch = REG_ARCH[reg.id] || 'elder';
      orders.push(mkOrder(uid++, arch, reg.usual, reg));
    });
    for (var i = regOrders.length; i < N; i++) {
      var arch = weightedPick(mix);
      var rid = pickRecipe(store, arch);
      if (!rid) continue;
      orders.push(mkOrder(uid++, arch, rid, null));
    }
    // 学生「成群结队」：三成学生会带一个同伴一起来（再多一单）
    var extraStu = [];
    orders.forEach(function (o) {
      if (o.arch === 'student' && !o.regular && orders.length + extraStu.length < 44 && Math.random() < 0.3) {
        var rid2 = pickRecipe(store, 'student');
        if (rid2) extraStu.push(mkOrder(uid++, 'student', rid2, null));
      }
    });
    if (extraStu.length) orders = orders.concat(extraStu);
    // 乱序再排到达时间
    shuffle(orders);
    var T = Math.min(124, 26 + orders.length * 2.95);
    orders.forEach(function (o, idx) {
      o.arriveAt = T * (idx + 0.55 + Math.random() * 0.4) / orders.length;
    });
    orders.sort(function (a, b) { return a.arriveAt - b.arriveAt; });

    // 员工
    var staffList = [];
    var myIdx = s.active;
    Object.keys(s.staff).forEach(function (id) {
      var x = s.staff[id];
      if (x.store === myIdx) {
        staffList.push({ id: id, timer: 0, interval: G.staffSpeed(id), acc: G.staffAcc(id) });
      }
    });

    window.SV = SV = {
      storeIdx: myIdx, orders: orders, next: 0, t: 0, T: T, paused: false, finished: false,
      queue: [], activeUid: null, cup: { base: null, top: null, topN: 0, sugar: null, ice: null },
      phase: 'build', pendingQ: null, shake: null, tutHold: false,
      stats: { served: 0, wrong: 0, walkouts: 0, soldout: 0, combo: 0, bestCombo: 0, revenue: 0, tips: 0, perfect: 0, regServed: 0, shakePerfect: 0, repStart: s.rep, cupsByRecipe: {} },
      staff: staffList, lastTs: 0, endAt: 0, dirty: true
    };
    return { ok: true };
  };

  function priceFor(store, arch, recipeId) {
    var p = G.priceOf(store, recipeId);
    if (arch === 'kid') p *= 1.15;                     // 小朋友：家长买单
    var act = G.actOf(store); if (act && act.priceMul) p *= act.priceMul;   // 折扣活动
    return Math.round(p * 10) / 10;
  }
  function mkOrder(uid, arch, recipeId, reg) {
    var s = S(), store = G.curStore(), loc = G.locOf(store), de = G.decorEff(store);
    var r = D.RECIPE_MAP[recipeId];
    var a = D.ARCHS[arch];
    var pat = a.patience * loc.patMod * (1 + (de.pat || 0)) * (reg ? 1.35 : 1) * G.pricePatience(G.priceOf(store, recipeId), r) * G.rand(0.92, 1.08);
    var look = ARCH_LOOK[arch];
    var seed = Math.floor(Math.random() * 9973);
    // 冰度（解锁后每单不同）
    var ice = null;
    if (s.craft.ice) {
      if (reg) ice = D.REG_ICE[reg.id] || 'less';
      else ice = pickIce(arch);
    }
    // 双份配料（解锁后部分客群会点）
    var dbl = false;
    if (s.craft.double && !reg) {
      var dblW = { student: 0.22, kid: 0.26, nightowl: 0.24, office: 0.08, elder: 0.04, visitor: 0.10 }[arch] || 0;
      dbl = Math.random() < dblW;
    }
    return {
      uid: uid, arch: arch, regular: reg ? reg.id : null, recipe: recipeId, patience: pat, price: priceFor(store, arch, recipeId),
      state: 'wait', arriveAt: 0, joinedAt: null, uidKey: 'c' + uid, ice: ice, dbl: dbl,
      look: reg ? reg.look : { bg: look.bg, cloth: look.cloth, seed: seed, acc: look.accs[seed % look.accs.length] }
    };
  }
  function pickIce(arch) {
    var base = D.ARCH_ICE[arch] || D.ARCH_ICE.student;
    var w = { hot: base.hot, none: base.none, less: base.less, normal: base.normal };
    var season = G.seasonId(), wid = S().weatherId;
    if (season === 'summer') { w.normal *= 1.5; w.less *= 1.1; w.hot *= 0.2; }
    if (season === 'winter') { w.hot *= 3.5; w.normal *= 0.5; w.less *= 0.7; }
    if (wid === 'hot') { w.normal *= 1.3; w.hot *= 0.3; }
    if (wid === 'cold') { w.hot *= 1.8; w.normal *= 0.6; }
    var total = 0; D.ICE.forEach(function (ic) { total += w[ic.id]; });
    var r = Math.random() * total, acc = 0;
    for (var i = 0; i < D.ICE.length; i++) { acc += w[D.ICE[i].id]; if (r <= acc) return D.ICE[i].id; }
    return 'less';
  }
  function shuffle(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } }
  function weightedPick(mix) {
    var r = Math.random(), acc = 0;
    for (var i = 0; i < D.ARCH_IDS.length; i++) { acc += mix[D.ARCH_IDS[i]] || 0; if (r <= acc) return D.ARCH_IDS[i]; }
    return D.ARCH_IDS[0];
  }
  function pickRecipe(store, arch) {
    var cand = [], weights = [], total = 0;
    (store.menu || []).forEach(function (id) {
      if (!G.sellableNow(id)) return;
      if (G.maxCups(store, id) <= 0) return;
      var r = D.RECIPE_MAP[id];
      var w = G.appeal(r, arch) * G.priceFactor(G.priceOf(store, id), G.recPrice(r));
      cand.push(id); weights.push(w); total += w;
    });
    if (!cand.length) return null;
    var x = Math.random() * total, acc = 0;
    for (var i = 0; i < cand.length; i++) { acc += weights[i]; if (x <= acc) return cand[i]; }
    return cand[cand.length - 1];
  }

  // ================= 实时引擎 =================
  GAME.tick = function (dt) {
    if (!SV || SV.finished || SV.paused || SV.tutHold) return;
    var s = S(), store = s.stores[SV.storeIdx];
    SV.t += dt;

    // 到场
    while (SV.next < SV.orders.length && SV.orders[SV.next].arriveAt <= SV.t) {
      if (SV.queue.length >= (SV.qCap || 6)) break;   // 订单区域放不下：先不让新客人进来，等空出位置
      var o = SV.orders[SV.next++];
      o.joinedAt = SV.t;
      SV.queue.push(o);
      if (SV.activeUid == null) SV.activeUid = o.uidKey;
    }
    // 超时离开
    for (var i = SV.queue.length - 1; i >= 0; i--) {
      var c = SV.queue[i];
      if (patienceLeft(c) <= 0) {
        SV.queue.splice(i, 1);
        SV.stats.walkouts++; s.stats.walkouts++;
        s.rep = r3(s.rep - 0.04);
        SV.stats.combo = 0;
        if (SV.activeUid === c.uidKey) SV.activeUid = SV.queue.length ? SV.queue[0].uidKey : null;
        if (window.UI && UI.toast) UI.toast((c.regular ? D.REG_MAP[c.regular].name : D.ARCHS[c.arch].name) + ' 等不及走了…', 'bad');
        if (window.UI && UI.sfx) UI.sfx('bad');
      }
    }
    // 员工自动出杯
    SV.staff.forEach(function (st) {
      if (SV.queue.length < 2) { st.timer = Math.min(st.timer, st.interval * 0.5); return; }
      st.timer += dt;
      if (st.timer >= st.interval) {
        st.timer = 0;
        var target = null;
        for (var k = 1; k < SV.queue.length; k++) {
          var q = SV.queue[k];
          if (SV.activeUid === q.uidKey) continue;
          if (G.maxCups(store, q.recipe) <= 0) continue;
          if (!target || patienceLeft(q) < patienceLeft(target)) target = q;
        }
        if (target) {
          consume(target.recipe);
          if (Math.random() < st.acc) {
            serveCustomer(target, true, st);
          } else {
            SV.stats.wrong++; s.stats.wrong++;
            s.rep = r3(s.rep - 0.015);
            reducePatience(target, 0.25);
            if (window.UI && UI.toast) UI.toast(D.STAFF_MAP[st.id].name + ' 出错了…', 'bad');
          }
        }
      }
    });

    // 结束判定
    if (SV.next >= SV.orders.length && SV.queue.length === 0 && !SV.endAt) {
      SV.endAt = SV.t + 1.0;
    }
    if (SV.endAt && SV.t >= SV.endAt) {
      SV.finished = true;
      GAME.endDay();
    }
    if (window.UI && UI.serviceSync) UI.serviceSync();
  };

  GAME.patienceLeft = function (c) { return c.patience - (SV.t - c.joinedAt); };
  function patienceLeft(c) { return c.patience - (SV.t - c.joinedAt); }
  function reducePatience(c, frac) {
    var left = Math.max(0, patienceLeft(c));
    c.patience = (SV.t - c.joinedAt) + left * (1 - frac);
  }

  function consume(recipeId) {
    var store = S().stores[SV.storeIdx];
    var r = D.RECIPE_MAP[recipeId];
    store.stock[r.base] = Math.max(0, (store.stock[r.base] || 0) - 1);
    store.stock[r.top] = Math.max(0, (store.stock[r.top] || 0) - 1);
  }

  GAME.pickCup = function (part, id) {
    if (!SV || SV.paused) return;
    if (SV.phase && SV.phase !== 'build') return;
    var s = S();
    if (part === 'top') {
      if (SV.cup.top !== id) { SV.cup.top = id; SV.cup.topN = 1; }
      else if (s.craft.double && (SV.cup.topN || 1) < 2) { SV.cup.topN = 2; }
      else { SV.cup.top = null; SV.cup.topN = 0; }
      return;
    }
    SV.cup[part] = (SV.cup[part] === id) ? null : id;
  };
  GAME.clearCup = function () {
    if (!SV) return;
    SV.cup = { base: null, top: null, topN: 0, sugar: null, ice: null };
    SV.phase = 'build'; SV.pendingQ = null; SV.shake = null;
  };
  GAME.setPhase = function (p) { if (SV) SV.phase = p; };

  GAME.activeCustomer = function () {
    if (!SV) return null;
    for (var i = 0; i < SV.queue.length; i++) if (SV.queue[i].uidKey === SV.activeUid) return SV.queue[i];
    return SV.queue[0] || null;
  };
  GAME.setActive = function (uidKey) {
    if (!SV) return;
    if (SV.queue.some(function (c) { return c.uidKey === uidKey; })) SV.activeUid = uidKey;
  };

  GAME.serveActive = function (quality) {
    if (!SV || SV.paused || SV.finished) return;
    var s = S(), store = s.stores[SV.storeIdx];
    var c = GAME.activeCustomer();
    if (!c) return;
    var r = D.RECIPE_MAP[c.recipe];
    var cup = SV.cup;
    var needTopN = c.dbl ? 2 : 1;
    var needIce = c.ice || null;
    if (!cup.base || !cup.top || !cup.sugar) return;
    if (needIce && !cup.ice) return;

    if (G.maxCups(store, c.recipe) <= 0 && (cup.base === r.base && cup.top === r.top)) {
      if (window.UI && UI.toast) UI.toast('料不够了，做不出来…', 'bad');
      return;
    }
    // 扣料（做错也会耗掉；双份配料扣 2 份）
    var topCost = cup.topN || 1;
    if ((store.stock[cup.base] || 0) <= 0 || (store.stock[cup.top] || 0) < topCost) {
      if (window.UI && UI.toast) UI.toast('这个料已经用完了', 'bad');
      return;
    }
    store.stock[cup.base]--; store.stock[cup.top] -= topCost;

    var ok = (cup.base === r.base && cup.top === r.top && (cup.topN || 1) === needTopN && cup.sugar === r.sugar && (!needIce || cup.ice === needIce));
    if (ok) {
      SV.stats.combo++;
      if (SV.stats.combo > SV.stats.bestCombo) SV.stats.bestCombo = SV.stats.combo;
      GAME.taskAdd('combo', SV.stats.combo);
      var qKey = quality || 'good';
      var qm = QUALITY[qKey] || QUALITY.good;
      if (qKey === 'perfect') { SV.stats.shakePerfect = (SV.stats.shakePerfect || 0) + 1; s.stats.perfectShakes = (s.stats.perfectShakes || 0) + 1; GAME.taskAdd('shake', 1); }
      serveCustomer(c, false, null, qm, qKey);
      s.stats.bestCombo = Math.max(s.stats.bestCombo, SV.stats.bestCombo);
      if (window.UI && UI.sfx) UI.sfx(qKey === 'perfect' ? 'perfect' : (qKey === 'weak' || qKey === 'over') ? 'weak' : 'good');
    } else {
      SV.stats.wrong++; s.stats.wrong++;
      s.rep = r3(s.rep - 0.03);
      SV.stats.combo = 0;
      reducePatience(c, 0.30);
      if (window.UI && UI.toast) UI.toast('做错了！' + (c.regular ? D.REG_MAP[c.regular].name : D.ARCHS[c.arch].name) + ' 要的是「' + r.name + '」', 'bad');
      if (window.UI && UI.sfx) UI.sfx('bad');
    }
    SV.cup = { base: null, top: null, topN: 0, sugar: null, ice: null };
    SV.phase = 'build'; SV.pendingQ = null; SV.shake = null;
    SV.dirty = true;
  };

  GAME.apologize = function (uidKey) {
    if (!SV) return;
    var s = S(), store = s.stores[SV.storeIdx];
    var idx = -1;
    SV.queue.forEach(function (c, i) { if (c.uidKey === uidKey) idx = i; });
    if (idx < 0) return;
    var c = SV.queue[idx];
    if (G.maxCups(store, c.recipe) > 0) return; // 只有售罄才能致歉送走
    SV.queue.splice(idx, 1);
    SV.stats.soldout++;
    s.rep = r3(s.rep - 0.015);
    if (SV.activeUid === uidKey) SV.activeUid = SV.queue.length ? SV.queue[0].uidKey : null;
    if (window.UI && UI.toast) UI.toast('「不好意思，这款卖完了」', 'info');
    SV.dirty = true;
  };

  function serveCustomer(c, byStaff, staff, qm, qKey) {
    var s = S(), store = s.stores[SV.storeIdx], de = G.decorEff(store);
    var r = D.RECIPE_MAP[c.recipe], a = D.ARCHS[c.arch], loc = G.locOf(store);
    var idx = SV.queue.indexOf(c); if (idx >= 0) SV.queue.splice(idx, 1);
    var left = Math.max(0, patienceLeft(c));
    var fast = left / c.patience > 0.55 && !(qm && qm.fast === false);
    var price = c.price;
    var comboNow = SV.stats.combo;
    var tipRate = 0.06 + (fast ? 0.06 : 0) + Math.min(0.05, comboNow * 0.004);
    var tip = price * tipRate * a.tip * loc.tipMod * (c.regular ? 1.3 : 1) * (1 + (de.tip || 0));
    if (c.arch === 'office') tip *= (fast ? 1.5 : 0.7);   // 赶时间：快给多，慢给少
    if (c.arch === 'nightowl') tip *= 1.2;                // 夜猫子出手大方
    if (byStaff) tip *= 0.5;
    if (qm) tip *= qm.tip;
    tip = Math.round(tip * 2) / 2;
    SV.stats.revenue += price; SV.stats.tips += tip; SV.stats.served++;
    SV.stats.cupsByRecipe[c.recipe] = (SV.stats.cupsByRecipe[c.recipe] || 0) + 1;
    if (fast) SV.stats.perfect++;
    s.money = G.r1(s.money + price + tip);
    s.stats.cups++; s.stats.revenue += price; s.stats.tips += tip;
    var repGain = (0.003 * (1 + (de.rep || 0)) + (fast ? 0.001 : 0)) * (qm ? qm.rep : 1) + ((qm && qm.extraRep) || 0);
    if (c.arch === 'elder' || c.arch === 'visitor') repGain += 0.002;   // 口口相传 / 拍照打卡
    s.rep = G.clamp(Math.round((s.rep + repGain) * 1000) / 1000, 0.5, 5);

    // 任务
    GAME.taskAdd('serve', 1);
    if (fast) GAME.taskAdd('perfect', 1);
    GAME.taskAdd('revenue', price + tip);
    if (SV.stats.wrong === 0) GAME.taskAdd('nomistake', 1);
    GAME.taskAdd('recipe', 1, { recipeId: c.recipe });

    // 熟客
    if (c.regular) {
      var reg = D.REG_MAP[c.regular], rs = s.regulars[c.regular];
      rs.met = true; rs.served++;
      SV.stats.regServed++;
      GAME.taskAdd('regular', 1);
      var nextCh = rs.chapter; // 0..3 下一段
      if (nextCh < reg.chapters.length && rs.served >= reg.chapters[nextCh].at) {
        rs.chapter++;
        var chObj = reg.chapters[rs.chapter - 1];
        var reward = [20, 40, 70, 120][rs.chapter - 1] || 20;
        var repR = [0.03, 0.05, 0.06, 0.08][rs.chapter - 1] || 0.03;
        s.money += reward;
        s.rep = r3(s.rep + repR);
        s.stats.stories++;
        if (!s.storyQueue) s.storyQueue = [];
        s.storyQueue.push({ reg: c.regular, ch: rs.chapter });
        if (window.UI && UI.toast) UI.toast('📖 解锁《' + reg.name + '》第 ' + rs.chapter + ' 段：' + chObj.title, 'story');
      }
    }
    if (SV.activeUid === c.uidKey) SV.activeUid = SV.queue.length ? SV.queue[0].uidKey : null;
    if (window.UI && UI.onServed) UI.onServed(c, price, tip, fast, byStaff, staff, qKey || 'good');
    SV.dirty = true;
  }

  // ================= 打烊结算 =================
  GAME.endDay = function () {
    var s = S();
    if (s.lastReport) return;
    var store = s.stores[SV.storeIdx] || G.curStore();
    var loc = G.locOf(store), de = G.decorEff(store);
    var st = SV.stats;

    // 工资：本店员工
    var wages = 0, unassigned = 0;
    Object.keys(s.staff).forEach(function (id) {
      var x = s.staff[id];
      var w = G.wageOf(id);
      if (x.store === SV.storeIdx) wages += w;
      else if (x.store == null || x.store < 0 || x.store >= s.stores.length) unassigned += w;
    });
    var rent = loc.rent;

    // 其他分店（被动经营）
    var branchList = [];
    var branchProfit = 0;
    s.stores.forEach(function (b, i) {
      if (i === SV.storeIdx) return;
      var br = G.calcBranch(b);
      var prof = G.r1(br.profit);
      branchProfit += prof;
      s.money += prof;
      branchList.push({ idx: i, name: G.storeName(b), loc: D.LOC_MAP[b.locId].short, profit: prof, cups: br.cups });
    });

    s.money = G.r1(s.money - (wages + unassigned + rent));

    // 今日任务结算
    var taskList = (s.tasks || []).map(function (t) { return { icon: t.icon, desc: t.desc, done: !!t.done, reward: t.reward, rep: t.rep, progress: t.type === 'revenue' ? (t.progress | 0) : t.progress, target: t.target }; });
    (s.tasks || []).forEach(function (t) {
      if (t.done && !t.claimed) {
        t.claimed = true;
        s.money += t.reward;
        s.rep = r3(s.rep + t.rep);
      }
    });

    // 口碑：零差评日
    var perfectDay = (st.wrong === 0 && st.walkouts === 0 && st.soldout === 0 && st.served >= 5);
    if (perfectDay) { s.rep = r3(s.rep + 0.03); s.stats.perfectDays++; }

    // 隔夜损耗
    var spoil = [];
    Object.keys(store.stock || {}).forEach(function (k) {
      var t = D.TOP_MAP[k];
      if (!t || !t.perish) return;
      var q = store.stock[k];
      var loss = Math.floor(q * 0.15);
      if (loss > 0) { store.stock[k] = q - loss; spoil.push({ name: t.name, n: loss }); }
    });

    // 统计
    s.stats.daysClosed++;
    s.stats.bestDay = Math.max(s.stats.bestDay, G.r1(st.revenue));
    if (G.festival()) s.stats.festivals++;
    s.history.push({ day: s.day, rev: G.r1(st.revenue), profit: 0, cups: st.served });

    var net = G.r1(st.revenue + st.tips - (store.today ? store.today.purchases : 0) - wages - unassigned - rent + branchProfit);
    s.history[s.history.length - 1].profit = net;

    // 竞争日 / 主线剧情
    if (s.compDays > 0) s.compDays--;
    var mainNews = GAME.checkMainStory();

    // 成就
    var newAch = GAME.checkAch();
    var newAchInfo = newAch.map(function (id) { var a = D.ACH_MAP[id]; return { id: id, name: a.name, icon: a.icon, reward: a.reward }; });

    var stories = (s.storyQueue || []).slice();
    var repStart = st.repStart;
    s.lastReport = {
      day: s.day, label: G.today().label, seasonName: G.today().season.name, weatherId: s.weatherId, festival: G.festival() ? G.festival().name : null,
      storeName: G.storeName(store), locShort: loc.short,
      revenue: G.r1(st.revenue), tips: G.r1(st.tips), purchases: G.r1(store.today ? store.today.purchases : 0),
      wages: G.r1(wages + unassigned), rent: G.r1(rent), branchProfit: G.r1(branchProfit), branchList: branchList, net: net,
      served: st.served, wrong: st.wrong, walkouts: st.walkouts, soldout: st.soldout, bestCombo: st.bestCombo, perfect: st.perfect, regServed: st.regServed,
      repStart: repStart, repEnd: s.rep, perfectDay: perfectDay, spoil: spoil, tasks: taskList, newAch: newAchInfo, stories: stories,
      shakePerfect: st.shakePerfect || 0, mainNews: mainNews,
      moneyAfter: G.r1(s.money), totalOrders: SV.orders.length
    };
    s.storyQueue = []; s.mainQueue = [];
    G.save();
    if (window.UI && UI.showClose) UI.showClose();
    return s.lastReport;
  };

  // ================= 主线：外婆的信 & 老街风云 =================
  GAME.checkMainStory = function () {
    var s = S(), out = [];
    if (s.mainCh < D.STORY_MAIN.length) {
      var ch = D.STORY_MAIN[s.mainCh];
      var ok1 = false; try { ok1 = ch.check(s); } catch (e) { ok1 = false; }
      if (ok1) {
        s.mainCh++;
        if (ch.reward && ch.reward.money) s.money = G.r1(s.money + ch.reward.money);
        if (ch.rep) s.rep = r3(s.rep + ch.rep);
        out.push({ kind: 'letter', idx: s.mainCh - 1, id: ch.id, title: ch.title, icon: '✉️' });
      }
    }
    if (s.townCh < D.STORY_TOWN.length) {
      var t = D.STORY_TOWN[s.townCh];
      var ok2 = false; try { ok2 = t.check(s); } catch (e) { ok2 = false; }
      if (ok2) {
        s.townCh++;
        if (t.reward && t.reward.money) s.money = G.r1(s.money + t.reward.money);
        if (t.rep) s.rep = r3(s.rep + t.rep);
        if (t.eff) {
          if (t.eff.compDays) s.compDays = t.eff.compDays;
          if (t.eff.fairDay) s.fairDay = s.day + 1;
        }
        out.push({ kind: 'town', idx: s.townCh - 1, id: t.id, title: t.title, icon: t.icon || '📰' });
      }
    }
    if (D.SIDE && s.sideCh < D.SIDE.length) {
      var sd = D.SIDE[s.sideCh];
      var ok3 = false; try { ok3 = sd.check(s); } catch (e) { ok3 = false; }
      if (ok3) {
        s.sideCh++;
        if (sd.reward && sd.reward.money) s.money = G.r1(s.money + sd.reward.money);
        if (sd.rep) s.rep = r3(s.rep + sd.rep);
        out.push({ kind: 'side', idx: s.sideCh - 1, id: sd.id, title: sd.title, icon: sd.icon || '🎀' });
      }
    }
    out.forEach(function (x) { if (s.mainQueue.indexOf(x) < 0) s.mainQueue.push(x); });
    return out;
  };

  // ================= 自创招牌配方 =================
  GAME.customState = function () {
    var s = S();
    if (!s.craft.custom) return { state: 'locked' };
    if (s.money < 150) return { state: 'need', why: '还差 ¥' + G.fmt(150 - s.money) };
    return { state: 'ok', cost: 150 };
  };
  GAME.createCustom = function (o) {
    var s = S();
    if (!s.craft.custom) return { err: '还没解锁自创招牌' };
    if (s.money < 150) return { err: '钱不够啦（需要 ¥150）' };
    var name = String((o && o.name) || '').trim().slice(0, 8);
    if (name.length < 2) return { err: '给招牌起个名字吧（2–8 字）' };
    if (!D.BASE_MAP[o.base] || !D.TOP_MAP[o.top] || !D.SUGAR_MAP[o.sugar]) return { err: '先把茶底、配料、糖度选齐' };
    if (D.BASE_MAP[o.base].season || D.TOP_MAP[o.top].season) return { err: '季节限定原料不能放进招牌' };
    var dup = D.RECIPES.some(function (r) { return r.base === o.base && r.top === o.top && r.sugar === o.sugar; });
    if (dup) return { err: '这个组合已经有茶了，换个搭配试试' };
    var dupN = D.RECIPES.some(function (r) { return r.name === name; });
    if (dupN) return { err: '名字和别的茶重了' };
    var r = { id: 'rc_' + Date.now().toString(36) + Math.floor(Math.random() * 90 + 10), name: name, base: o.base, top: o.top, sugar: o.sugar, tier: 'c', custom: true };
    s.money = G.r1(s.money - 150);
    s.customRecipes.push(r);
    s.recipes[r.id] = true;
    D.RECIPE_MAP[r.id] = r;
    D.RECIPES.push(r);
    G.save();
    return { ok: true, recipe: r };
  };

  // ================= 成就 =================
  GAME.checkAch = function () {
    var s = S(), newly = [];
    D.ACHIEVEMENTS.forEach(function (a) {
      if (s.ach[a.id]) return;
      var ok = false; try { ok = a.check(s); } catch (e) { ok = false; }
      if (ok) { s.ach[a.id] = s.day; s.money += a.reward; newly.push(a.id); }
    });
    return newly;
  };

  // ================= 营业前操作 =================
  GAME.toggleMenu = function (recipeId) {
    var s = S(), store = G.curStore();
    var i = store.menu.indexOf(recipeId);
    if (i >= 0) { store.menu.splice(i, 1); G.save(); return { ok: true }; }
    if (!s.recipes[recipeId]) return { err: '还没研发这个配方' };
    if (!G.sellableNow(recipeId)) return { err: '这款是季节限定，现在不当季' };
    if (store.menu.length >= G.menuSlots(store)) return { err: '菜单槽位满了（' + G.menuSlots(store) + '个），去「分店」里扩建吧' };
    store.menu.push(recipeId);
    if (store.prices[recipeId] == null) store.prices[recipeId] = G.recPrice(recipeId);
    G.save();
    return { ok: true };
  };
  GAME.stepPrice = function (recipeId, dir) {
    var store = G.curStore(), r = D.RECIPE_MAP[recipeId];
    var cur = G.priceOf(store, recipeId);
    var min = Math.ceil(G.cost(r) * 1.5 * 2) / 2, max = Math.round(G.recPrice(r) * 2.5 * 2) / 2;
    var next = G.clamp(cur + dir * 0.5, min, max);
    store.prices[recipeId] = next;
    G.save();
  };
  GAME.buyItem = function (itemId, qty) {
    var s = S(), store = G.curStore();
    var it = D.BASE_MAP[itemId] || D.TOP_MAP[itemId]; if (!it) return;
    if (it.season && it.season !== G.seasonId()) return { err: '不当季' };
    var cost = Math.round(qty * it.cost * 10) / 10;
    if (qty <= 0) return;
    if (s.money < cost) return { err: '钱不够啦' };
    s.money = G.r1(s.money - cost);
    store.stock[itemId] = (store.stock[itemId] || 0) + qty;
    store.today.purchases = G.r1((store.today.purchases || 0) + cost);
    G.save();
    return { ok: true, cost: cost };
  };
  GAME.restockNeed = function (store) {
    var f = G.forecast(store);
    var est = Math.round(f.n * 0.95);
    var menu = (store.menu || []).filter(function (id) { return G.sellableNow(id); });
    var need = {};
    if (!menu.length) return need;
    var weights = menu.map(function (id) { var rv = G.menuReview(store, id); return rv.cls === 'hot' ? 1.5 : rv.cls === 'good' ? 1.1 : rv.cls === 'mid' ? 0.8 : 0.5; });
    var sum = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
    menu.forEach(function (id, i) {
      var r = D.RECIPE_MAP[id];
      var cups = est * weights[i] / sum + 0.5;
      need[r.base] = (need[r.base] || 0) + Math.ceil(cups * 1.1);
      need[r.top] = (need[r.top] || 0) + Math.ceil(cups * 1.1);
    });
    return need;
  };
  GAME.oneClickRestock = function () {
    var s = S(), store = G.curStore();
    var need = GAME.restockNeed(store), total = 0, bought = 0;
    Object.keys(need).forEach(function (id) {
      var have = G.stockOf(store, id), d = need[id] - have;
      if (d <= 0) return;
      var it = D.BASE_MAP[id] || D.TOP_MAP[id];
      var cost = Math.round(d * it.cost * 10) / 10;
      if (s.money - total < cost) return;
      total += cost;
      store.stock[id] = have + d;
      bought += d;
    });
    s.money = G.r1(s.money - total);
    store.today.purchases = G.r1((store.today.purchases || 0) + total);
    G.save();
    return { total: total, bought: bought };
  };

  // ================= 研发 =================
  GAME.researchState = function (recipeId) {
    var s = S(), r = D.RECIPE_MAP[recipeId];
    if (s.recipes[recipeId]) return { state: 'owned' };
    if (r.tier === 'l') return { state: 'loc', why: '开「' + D.LOC_MAP[r.locId].short + '」店自动获得' };
    if (r.season && r.season !== G.seasonId()) return { state: 'season', why: '仅' + D.SEASONS[r.season].name + '季可研发（' + D.SEASONS[r.season].icon + '）' };
    var u = r.unlock || {};
    var lacks = [];
    if (u.rep && s.rep < u.rep) lacks.push('口碑 ' + u.rep.toFixed(1) + '★');
    if (u.cost && s.money < u.cost) lacks.push('钱 ¥' + G.fmt(Math.round((u.cost - s.money) * 10) / 10));
    if (lacks.length) return { state: 'need', why: '还差 ' + lacks.join('、') + '（研发出价 ¥' + G.fmt(u.cost || 0) + '）' };
    return { state: 'ok', cost: u.cost || 0, rep: u.rep || 0 };
  };
  GAME.research = function (recipeId) {
    var s = S(), st = GAME.researchState(recipeId);
    if (st.state !== 'ok') return { err: st.why || '现在不能研发' };
    s.money = G.r1(s.money - st.cost);
    s.recipes[recipeId] = true;
    G.save();
    return { ok: true };
  };

  // ================= 装修 =================
  GAME.buyDecor = function (decorId) {
    var s = S(), store = G.curStore(), d = D.DECOR_MAP[decorId];
    if (store.decors.indexOf(decorId) >= 0) return { err: '已经买过了' };
    if (s.money < d.cost) return { err: '钱不够啦' };
    s.money = G.r1(s.money - d.cost);
    store.decors.push(decorId);
    GAME.checkAch();
    G.save();
    return { ok: true };
  };

  // ================= 员工 =================
  GAME.hireStaff = function (staffId) {
    var s = S(), c = D.STAFF_MAP[staffId];
    if (s.staff[staffId]) return { err: '已经雇了' };
    if (s.rep < c.reqRep) return { err: '口碑不够' };
    if (s.money < c.hire) return { err: '钱不够啦' };
    var store = G.curStore();
    if (GAME.assignedCount(s.active) >= G.staffSlots(store)) return { err: '本店员工槽位满了（' + G.staffSlots(store) + '），扩建或调到别的店' };
    s.money = G.r1(s.money - c.hire);
    s.staff[staffId] = { lv: 1, store: s.active, lead: false };
    GAME.checkAch();
    G.save();
    return { ok: true };
  };
  GAME.assignedCount = function (storeIdx) {
    var s = S(), n = 0;
    Object.keys(s.staff).forEach(function (id) { if (s.staff[id].store === storeIdx) n++; });
    return n;
  };
  GAME.trainStaff = function (staffId) {
    var s = S(), x = s.staff[staffId]; if (!x) return;
    var cost = G.trainCost(staffId);
    if (cost == null) return { err: '已经满级' };
    if (s.money < cost) return { err: '钱不够啦' };
    s.money = G.r1(s.money - cost); x.lv++;
    G.save();
    return { ok: true };
  };
  GAME.assignStaff = function (staffId, storeIdx, asLead) {
    var s = S(), x = s.staff[staffId]; if (!x) return;
    if (asLead) {
      // 一店一个店长
      Object.keys(s.staff).forEach(function (id) { if (id !== staffId && s.staff[id].lead && s.staff[id].store === storeIdx) s.staff[id].lead = false; });
      x.lead = true; x.store = storeIdx; G.save(); return { ok: true };
    }
    if (x.store !== storeIdx && GAME.assignedCount(storeIdx) >= G.staffSlots(s.stores[storeIdx])) return { err: '那家店员工槽位满了' };
    x.store = storeIdx; x.lead = false; G.save(); return { ok: true };
  };
  GAME.unlead = function (staffId) { var s = S(); if (s.staff[staffId]) { s.staff[staffId].lead = false; G.save(); } };
  GAME.fireStaff = function (staffId) {
    var s = S(), x = s.staff[staffId]; if (!x) return;
    delete s.staff[staffId]; G.save();
  };

  // ================= 分店 / 扩建 =================
  GAME.locsAvailable = function () {
    var s = S();
    var owned = s.stores.map(function (st) { return st.locId; });
    return D.LOCS.filter(function (l) { return owned.indexOf(l.id) < 0; });
  };
  GAME.openBranchState = function (locId) {
    var s = S(), loc = D.LOC_MAP[locId];
    if (s.stores.some(function (st) { return st.locId === locId; })) return { state: 'owned' };
    var lacks = [];
    if (s.rep < loc.reqRep) lacks.push('口碑 ' + loc.reqRep.toFixed(1) + '★');
    if (s.money < loc.cost) lacks.push('钱 ¥' + G.fmt(Math.round((loc.cost - s.money) * 10) / 10));
    // 可当店长的员工（非当前店长）
    var leads = Object.keys(s.staff).filter(function (id) { return !s.staff[id].lead; });
    if (!leads.length) lacks.push('一名可当店长的员工');
    if (lacks.length) return { state: 'need', why: '还差 ' + lacks.join('、'), cost: loc.cost };
    return { state: 'ok', cost: loc.cost };
  };
  GAME.openBranch = function (locId, leadId) {
    var s = S(), stt = GAME.openBranchState(locId);
    if (stt.state !== 'ok') return { err: stt.why || '现在不能开店' };
    if (!leadId || !s.staff[leadId] || s.staff[leadId].lead) return { err: '请选一位店长' };
    var loc = D.LOC_MAP[locId];
    s.money = G.r1(s.money - loc.cost);
    var store = G.makeStore(locId, loc.short + '店');
    store.focus = 'classic';
    s.stores.push(store);
    var idx = s.stores.length - 1;
    // 店长上任
    Object.keys(s.staff).forEach(function (id) { if (s.staff[id].lead && s.staff[id].store === idx) s.staff[id].lead = false; });
    s.staff[leadId].store = idx; s.staff[leadId].lead = true;
    store.lead = leadId;
    // 地段自带配方
    D.RECIPES.forEach(function (r) { if (r.tier === 'l' && r.locId === locId) s.recipes[r.id] = true; });
    s.stats.branchesOpened++;
    GAME.checkAch();
    G.save();
    return { ok: true };
  };
  GAME.syncLeads = function () {
    var s = S();
    s.stores.forEach(function (st, i) {
      var lead = null;
      Object.keys(s.staff).forEach(function (id) { if (s.staff[id].lead && s.staff[id].store === i) lead = id; });
      st.lead = lead;
    });
  };
  GAME.upgradeStore = function (idx) {
    var s = S(), st = s.stores[idx];
    var cost = st.lv === 1 ? 900 : st.lv === 2 ? 2800 : null;
    if (cost == null) return { err: '已经是三层大店啦' };
    if (s.money < cost) return { err: '钱不够啦' };
    s.money = G.r1(s.money - cost); st.lv++;
    G.save();
    return { ok: true };
  };
  GAME.switchStore = function (idx) {
    var s = S(); if (!s.stores[idx]) return;
    s.active = idx;
    var st = s.stores[idx];
    if (!st.menu || !st.menu.length) {
      st.menu = []; st.prices = st.prices || {};
      G.branchMenu(st).slice(0, G.menuSlots(st)).forEach(function (id) {
        st.menu.push(id);
        if (st.prices[id] == null) st.prices[id] = G.recPrice(id);
      });
    }
    if (!st.stock) st.stock = {};
    if (!st.today) st.today = { purchases: 0 };
    s.tasks = GAME.genTasks();
    G.save();
  };


  return GAME;
})();
