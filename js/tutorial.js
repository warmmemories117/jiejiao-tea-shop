/* 《街角茶饮铺》剧情式新手引导 —— 高亮聚光 + 说明气泡，分屏幕接续 */
(function () {
  var D = window.D;
  function S() { return window.S; }
  UI.tut = { active: false, steps: [], idx: 0, id: null };
  var root = null;

  function stepsFor(id) {
    var intro = [
      { screen: 'prep', sel: null, title: '周伯来了', text: '丫头，卷帘门一拉，就算开张了。你外婆当年就是我带的——头一天，我陪你走一遍：看预测、备料、开门、出杯、打烊。跟着高亮走就行。', btn: '好，听您的' },
      { screen: 'prep', sel: '.forecast', text: '先看这里：天气、季节、节日和口碑，决定今天大概来多少客人、都是些什么人。', btn: '下一步' },
      { screen: 'prep', sel: '.menu-card', text: '今日菜单。每款茶能 ±0.5 调价，「可售」是现有原料还能做几杯。头一天先别乱动，看着就行。', btn: '下一步' },
      { screen: 'prep', sel: '#ctaRestock', text: '左下角「一键补齐」按预测把料补足；也可以展开用料，逐项 +1 / +5。', btn: '下一步' },
      { screen: 'prep', sel: '.cta-bar .btn.primary', text: '准备好了，就点这里开门营业。第一天，我在旁边给你看着。', btn: '知道了' },
      { screen: 'service', sel: '.queue', text: '客人来了。气泡里是点单：茶名、配方；下面的彩条是耐心——走完客人就走了。', btn: '下一步' },
      { screen: 'service', sel: '#rowBase', text: '① 先选茶底（名称后面的数字是库存）。', btn: '下一步' },
      { screen: 'service', sel: '#rowTop', text: '② 再选配料。', btn: '下一步' },
      { screen: 'service', sel: '#rowSugar', text: '③ 最后选糖度。', btn: '下一步' },
      { screen: 'service', sel: '#serveBtn', text: '三样选齐，按钮就亮了，点「递出」。客人耐心过半时递出，算「快速出杯」，小费更多。', btn: '开始营业', endHold: true },
      { screen: 'close', sel: '.net-card', text: '打烊了。今日净利 = 营业额 + 小费 − 进货 − 工资 − 房租 + 分店净利。', btn: '下一步' },
      { screen: 'close', sel: '.stats-card', text: '这里看口碑变化和失误：零失误、零走人的一天，口碑会额外上涨。', btn: '下一步' },
      { screen: 'close', sel: '.cta-bar .btn.primary', text: '点这里进入新的一天。以后每天都会解锁一点新手艺，我都会在。', btn: '走起' }
    ];
    if (id === 'intro' || id === 'full') return intro;
    var ls = null; D.LESSONS.forEach(function (x) { if (x.id === id) ls = x; });
    if (ls && ls.tutSel) {
      return [{ screen: 'service', sel: ls.tutSel, title: ls.title, text: ls.tutText, btn: '知道啦', endHold: true }];
    }
    return [];
  }
  UI.tutSteps = stepsFor;

  function ensureDom() {
    if (root) return;
    root = document.createElement('div');
    root.id = 'tutRoot'; root.className = 'hidden';
    root.innerHTML = '<div id="tutSpot"></div>' +
      '<div id="tutBox"><div class="tut-top"><span class="tut-title"></span><span class="tut-count" id="tutCount"></span></div>' +
      '<div class="tut-text"></div><div class="tut-ops"><button class="btn primary tut-btn" id="tutBtn"></button><button class="tut-skip" id="tutSkip">跳过</button></div></div>';
    document.body.appendChild(root);
    root.querySelector('#tutBtn').addEventListener('click', function () { UI.tutNext(); });
    root.querySelector('#tutSkip').addEventListener('click', function () { UI.tutFinish(true); });
  }
  function hideDom() { if (root) root.classList.add('hidden'); }

  UI.startTutorial = function (id) {
    id = id || 'full';
    if (!window.S || UI.screen === 'title') { UI.toast('先开一家店再学吧～', 'info'); return; }
    var steps = stepsFor(id);
    if (!steps.length) return;
    UI.overlay = null;
    var ov = document.getElementById('overlay'); if (ov) { ov.classList.add('hidden'); ov.innerHTML = ''; }
    if (UI.closeModal) UI.closeModal();
    UI.tut = { active: true, steps: steps, idx: 0, id: id };
    UI.tutSync();
  };

  UI.tutSync = function () {
    var t = UI.tut;
    if (!t || !t.active) { hideDom(); return; }
    var st = t.steps[t.idx];
    if (!st) { UI.tutFinish(); return; }
    if (st.screen !== UI.screen) {
      hideDom();
      if (window.SV && UI.screen !== 'service') SV.tutHold = false;
      return;
    }
    if (UI.screen === 'service' && window.SV && SV.finished) { hideDom(); return; }
    if (UI.screen === 'service' && window.SV) SV.tutHold = true;
    showStep(st);
  };

  function showStep(st) {
    ensureDom();
    root.classList.remove('hidden');
    var tl = root.querySelector('.tut-title');
    tl.textContent = st.title || '';
    tl.style.display = st.title ? '' : 'none';
    root.querySelector('.tut-text').textContent = st.text;
    root.querySelector('#tutCount').textContent = (UI.tut.idx + 1) + ' / ' + UI.tut.steps.length;
    root.querySelector('#tutBtn').textContent = st.btn || '下一步';
    UI.tutPosition();
  }

  UI.tutPosition = function (noScroll) {
    var t = UI.tut;
    if (!t || !t.active || !root || root.classList.contains('hidden')) return;
    var st = t.steps[t.idx];
    if (!st) return;
    var spot = root.querySelector('#tutSpot'), box = root.querySelector('#tutBox');
    var vw = window.innerWidth, vh = window.innerHeight;
    var isWide = vw >= 760;
    var bw = isWide ? Math.min(560, vw - 72) : Math.min(340, vw - 24);
    box.style.width = bw + 'px';
    var el = st.sel ? document.querySelector(st.sel) : null;
    if (!el) {
      spot.style.display = 'none';
      box.style.left = Math.round((vw - bw) / 2) + 'px';
      box.style.top = Math.round(vh * 0.24) + 'px';
      return;
    }
    var r = el.getBoundingClientRect();
    var isFixed = false, n0 = el;
    while (n0 && n0 !== document.body) { if (getComputedStyle(n0).position === 'fixed') { isFixed = true; break; } n0 = n0.parentElement; }
    if (!noScroll && !isFixed && (r.top < 84 || r.bottom > vh - (isWide ? 320 : 200))) {
      try { el.scrollIntoView({ block: 'center' }); } catch (e) { el.scrollIntoView(); }
      r = el.getBoundingClientRect();
    }
    var pad = 6;
    spot.style.display = 'block';
    spot.style.left = (r.left - pad) + 'px'; spot.style.top = (r.top - pad) + 'px';
    spot.style.width = (r.width + pad * 2) + 'px'; spot.style.height = (r.height + pad * 2) + 'px';
    box.style.visibility = 'hidden';
    var bh = box.offsetHeight || 140;
    var below = r.bottom + 14;
    var top = (below + bh < vh - 12) ? below : Math.max(12, r.top - bh - 14);
    if (r.bottom > vh - 130 && (r.top - bh - 14) > 70) top = r.top - bh - 14;
    var left = Math.max(12, Math.min(vw - bw - 12, r.left + r.width / 2 - bw / 2));
    // 宽屏：若目标在左侧栏且右侧有空间，气泡放到目标右边，避免盖住下一张卡片
    if (isWide && el && (r.right + 16 + bw) <= vw - 12 && (r.bottom - r.top) < 520) {
      left = r.right + 16;
      top = Math.max(12, Math.min(vh - bh - 12, r.top));
    }
    box.style.left = Math.round(left) + 'px'; box.style.top = Math.round(top) + 'px';
    box.style.visibility = 'visible';
  };

  UI.tutNext = function () {
    var t = UI.tut; if (!t || !t.active) return;
    var st = t.steps[t.idx];
    if (st && st.endHold && window.SV) SV.tutHold = false;
    UI.sfx('click');
    t.idx++;
    if (t.idx >= t.steps.length) { UI.tutFinish(); return; }
    UI.tutSync();
  };

  UI.tutFinish = function () {
    var t = UI.tut;
    if (window.SV) SV.tutHold = false;
    hideDom();
    var id = t && t.id;
    UI.tut = { active: false, steps: [], idx: 0, id: null };
    if (window.S) {
      var s = S();
      if (id === 'intro' || id === 'full') { s.flags.tutDone = true; if (s.flags.tutPending === 'intro') s.flags.tutPending = null; }
      else if (id && s.flags.tutPending === id) s.flags.tutPending = null;
      G.save();
    }
    setTimeout(function () {
      if (window.UI && UI.afterRender && UI.screen === 'prep' && !(UI.tut && UI.tut.active) && !UI.modal) UI.afterRender();
    }, 60);
  };

  window.addEventListener('resize', function () { if (UI.tut.active) UI.tutPosition(); });
  window.addEventListener('scroll', function () { if (UI.tut.active && UI.screen === 'prep') UI.tutPosition(true); }, { passive: true });
})();
