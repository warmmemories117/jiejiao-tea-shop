/* 《街角茶饮铺》启动与键盘快捷键（v2.2：多端键鼠适配） */
(function () {
  var D = window.D;

  function isTyping() {
    var a = document.activeElement;
    return !!(a && /INPUT|TEXTAREA|SELECT/.test(a.tagName));
  }

  function bindKeys() {
    document.addEventListener('keydown', function (e) {
      var k = e.key, kl = k.toLowerCase();

      // —— 弹窗优先：Esc 关闭 / 数字键选择 / 回车确认主按钮 ——
      if (UI.modal) {
        if (k === 'Escape') { UI.closeModal(); e.preventDefault(); return; }
        if (isTyping()) return;
        if (/^[1-4]$/.test(k)) {
          var btns = document.querySelectorAll('.choice-btn, .pick-leads .lead-opt');
          var idx = Number(k) - 1;
          if (btns[idx]) { e.preventDefault(); btns[idx].click(); }
          return;
        }
        if (k === 'Enter') {
          var pb = document.querySelector('.modal-box .modal-btns .btn.primary');
          if (pb) { e.preventDefault(); pb.click(); }
        }
        return;
      }
      // —— 浮层面板：Esc 返回 ——
      if (UI.overlay) {
        if (k === 'Escape') { UI.closeOverlay(); e.preventDefault(); }
        return;
      }
      if (isTyping()) return;

      // —— 引导中：回车 / 空格 下一步 ——
      if (UI.tut && UI.tut.active && document.getElementById('tutRoot') && !document.getElementById('tutRoot').classList.contains('hidden')) {
        if (k === 'Enter' || k === ' ') { e.preventDefault(); UI.tutNext(); return; }
      }

      // —— 标题页 ——
      if (UI.screen === 'title') {
        if (k === 'Enter') { var tb = document.querySelector('.title-btns .btn.primary'); if (tb) { e.preventDefault(); tb.click(); } }
        return;
      }
      // —— 营业前 ——
      if (UI.screen === 'prep') {
        if (k === 'Enter') { e.preventDefault(); UI.openShop(); }
        else if (kl === 'b') { e.preventDefault(); UI.doRestock(); }
        else if (kl === '?') { e.preventDefault(); UI.openOverlay('help'); }
        return;
      }
      // —— 打烊 ——
      if (UI.screen === 'close') {
        if (k === 'Enter' || k === ' ') { e.preventDefault(); UI.goNextDay(); }
        return;
      }
      // —— 营业中 ——
      if (UI.screen !== 'service' || !window.SV || window.SV.paused || window.SV.finished) return;
      var sv = window.SV, store = window.S.stores[sv.storeIdx];
      var bases = D.BASES.filter(function (b) { return (store.stock[b.id] || 0) > 0 || sv.cup.base === b.id; });
      var tops = D.TOPS.filter(function (t) {
        if (t.season && t.season !== G.seasonId()) return false;
        return (store.stock[t.id] || 0) > 0 || sv.cup.top === t.id;
      });
      var bi = 'qwertyuiop'.indexOf(kl), ti = 'asdfghjkl'.indexOf(kl), si = '12345'.indexOf(k), ii = 'zxcv'.indexOf(kl);
      if (k.length === 1 && bi >= 0 && bases[bi]) { GAME.pickCup('base', bases[bi].id); UI.sfx('pick', 0); UI.syncBuilder(); e.preventDefault(); }
      else if (k.length === 1 && ti >= 0 && tops[ti]) { GAME.pickCup('top', tops[ti].id); UI.sfx('pick', 1); UI.syncBuilder(); e.preventDefault(); }
      else if (si >= 0 && D.SUGARS[si]) { GAME.pickCup('sugar', D.SUGARS[si].id); UI.sfx('pick', 2); UI.syncBuilder(); e.preventDefault(); }
      else if (k.length === 1 && ii >= 0 && D.ICE[ii] && window.S.craft.ice) { GAME.pickCup('ice', D.ICE[ii].id); UI.sfx('pick', 3); UI.syncBuilder(); e.preventDefault(); }
      else if (k === 'Enter') { if (e.repeat) return; UI.serveDown(); e.preventDefault(); }
      else if (k === ' ') { UI.clearCup(); e.preventDefault(); }
      else if (k === 'Escape' || kl === 'p') { UI.togglePause(); e.preventDefault(); }
      else if (k === 'Tab' || k === 'ArrowRight' || k === 'ArrowLeft') {
        var q = sv.queue;
        if (q.length > 1) {
          var cur = 0; for (var i = 0; i < q.length; i++) if (q[i].uidKey === sv.activeUid) cur = i;
          var nx = (cur + (k === 'ArrowLeft' ? -1 : 1) + q.length) % q.length;
          GAME.setActive(q[nx].uidKey); UI.sfx('click'); UI.syncBuilder();
        }
        e.preventDefault();
      }
    });
    document.addEventListener('keyup', function (e) {
      if (e.key === 'Enter' && UI.screen === 'service' && window.SV) { UI.serveUp(); }
    });
  }

  // ---------- 音频解锁：加载即试播；被系统拦住时，任意一次触碰 / 按键 / 滚动都能起播 ----------
  function audioRunning() {
    try { return window.SFX && SFX.songInfo && SFX.songInfo().ctx === 'running'; } catch (e) { return false; }
  }
  function updateSoundHint() {
    var h = document.getElementById('soundHint');
    if (h) h.classList.toggle('hidden', audioRunning() || UI.screen !== 'title');
  }
  function tryAudio() {
    try {
      if (window.SFX) { SFX.unlock(); if (UI.syncAudio) UI.syncAudio(); }
    } catch (e) {}
    if (!audioRunning()) setTimeout(updateSoundHint, 350); else updateSoundHint();
  }
  UI.kickAudio = tryAudio;

  function boot() {
    // 开发/测试静音：URL 加 ?mute=1（或 #mute）时整个页面不发声，避免多标签叠音
    try { if (/[?&#]mute(=1)?(&|$|#)/.test(location.search + location.hash) || location.hash === '#mute') window.__MUTE = true; } catch (e) {}
    UI.screen = 'title';
    UI.render();
    bindKeys();
    // 把文字里的 emoji 换成水墨小插画（并持续监听新增内容）
    try { if (window.EMO) { EMO.scan(document.getElementById('app')); EMO.start(); } } catch (e) {}
    // 一进来就尝试自动播放（环境允许就直接响）
    tryAudio(); setTimeout(tryAudio, 250); setTimeout(tryAudio, 900); setTimeout(updateSoundHint, 500);
    var hintPolls = 0;
    var hintTimer = setInterval(function () {
      updateSoundHint();
      if (audioRunning() || ++hintPolls > 24) clearInterval(hintTimer);
    }, 500);
    // 第一下任意交互（点 / 按 / 触摸 / 滚轮 / 滑动 / 点击）时解锁
    var kick = function () { if (document.hidden) return; if (!audioRunning()) tryAudio(); };
    ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown', 'wheel'].forEach(function (ev) {
      document.addEventListener(ev, kick, { capture: true, passive: true });
    });
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('focus', function () { if (!document.hidden) kick(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tryAudio(); });
    window.addEventListener('pageshow', function () { tryAudio(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
