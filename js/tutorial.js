/* 《街角茶饮铺》剧情式新手引导 —— 高亮聚光 + 说明气泡，分屏幕接续 */
(function () {
  var D = window.D;
  function S() { return window.S; }
  UI.tut = { active: false, steps: [], idx: 0, id: null };
  var root = null;

  function stepsFor(id) {
    var intro = [
      { screen: 'prep', sel: null, title: '周伯来了', text: '丫头，卷帘门一拉，就算开张了。你外婆当年就是我带的——头一天，我陪你走一遍。跟着高亮走，错不了。', btn: '我知道了' },
      { screen: 'prep', sel: '.forecast', text: '先看这里：什么天气、什么时节、什么日子，来的人就不一样。今天大概来多少、都是谁，心里先有个数。', btn: '我知道了' },
      { screen: 'prep', sel: '.menu-card', text: '这是今日菜单。价钱能半块半块地加减；「可售」是眼下的料还做得了几杯。头一天不急动它，看看就行。', btn: '我知道了' },
      { screen: 'prep', sel: '#ctaRestock', text: '「一键补齐」照着预测把料备足；也可以展开用料，一样一样 +1、+5。', btn: '我知道了' },
      { screen: 'prep', sel: '.cta-bar .btn.primary', text: '备好了就点这里开门。头一天，我在旁边看着你。', btn: '我知道了' },
      { screen: 'service', sel: '.queue', text: '客人进门了。气泡里是点单；下面那根彩条是耐心，走完了，人就走。', btn: '我知道了' },
      { screen: 'service', sel: '#rowBase', text: '先选茶底。名字后头的数字是库存。', btn: '我知道了' },
      { screen: 'service', sel: '#rowTop', text: '再选配料。', btn: '我知道了' },
      { screen: 'service', sel: '#rowSugar', text: '最后是糖度。', btn: '我知道了' },
      { screen: 'service', sel: '#serveBtn', text: '三样齐了，按钮就亮，点下去递出。客人耐心还没走一半就递出去，算「快速出杯」，小费也厚些。', btn: '我知道了', endHold: true },
      { screen: 'close', sel: '.net-card', text: '打烊了。今天的净利 = 营业额 + 小费 − 进货 − 工资 − 房租 + 分店净利。', btn: '我知道了' },
      { screen: 'close', sel: '.stats-card', text: '这里看口碑和失误。零失误、一个客人都没走，口碑还能多涨一点。', btn: '我知道了' },
      { screen: 'close', sel: '.cta-bar .btn.primary', text: '点这里，明天的日子就来了。往后每天都会教你一点新活，我都在。', btn: '我知道了' }
    ];
    if (id === 'intro' || id === 'full') return intro;
    var ls = null; D.LESSONS.forEach(function (x) { if (x.id === id) ls = x; });
    if (ls && ls.tutSel) {
      return [{ screen: 'service', sel: ls.tutSel, title: ls.title, text: ls.tutText, btn: '我知道了', endHold: true }];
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
    root.querySelector('#tutBtn').textContent = st.btn || '我知道了';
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
