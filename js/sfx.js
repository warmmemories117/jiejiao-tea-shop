/* 《街角茶饮铺》音效与背景音乐 —— WebAudio 合成，无需任何音频文件 */
window.SFX = (function () {
  var ctx = null, master = null, sfxBus = null, musicBus = null;
  var sfxOn = true, musicOn = true;
  var musicTimer = null, musicMode = null, nextT = 0, stepI = 0, walk = 4;
  var SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0]; // C 宫调五声
  var ROOTS = [130.81, 146.83, 164.81, 196.0];

  function ensure() {
    if (window.__MUTE) return null;
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.9;
      try {
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2;
        master.connect(comp); comp.connect(ctx.destination);
      } catch (e2) { master.connect(ctx.destination); }
      sfxBus = ctx.createGain(); sfxBus.gain.value = 1.0; sfxBus.connect(master);
      musicBus = ctx.createGain(); musicBus.gain.value = 0.85; musicBus.connect(master);
    } catch (e) { ctx = null; }
    return ctx;
  }
  function T() { return ctx.currentTime; }

  function tone(freq, t0, dur, o) {
    o = o || {};
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t0 + dur);
    var v = o.v == null ? 0.07 : o.v;
    var a = o.a == null ? 0.01 : o.a;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0003, v), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(o.dest || sfxBus);
    osc.start(t0); osc.stop(t0 + dur + 0.04);
  }
  function noise(t0, dur, o) {
    o = o || {};
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = o.type || 'bandpass'; f.frequency.value = o.freq || 1600; f.Q.value = o.q || 1.1;
    var g = ctx.createGain(); g.gain.value = o.v == null ? 0.06 : o.v;
    src.connect(f); f.connect(g); g.connect(o.dest || sfxBus);
    src.start(t0);
  }
  function seq(notes, gap, dur, o) {
    var t = T();
    notes.forEach(function (f, i) { tone(f, t + i * gap, dur, o); });
  }

  var lib = {
    click: function () { var t = T(); tone(560, t, 0.045, { type: 'triangle', v: 0.06, to: 480 }); noise(t, 0.025, { freq: 2400, v: 0.025 }); },
    open: function () { var t = T(); noise(t, 0.12, { freq: 900, v: 0.05, type: 'lowpass' }); tone(392, t, 0.12, { type: 'sine', v: 0.04 }); },
    close: function () { noise(T(), 0.08, { freq: 1200, v: 0.04 }); },
    pick: function (step) { var t = T(); tone(600 + (step || 0) * 90, t, 0.07, { type: 'triangle', v: 0.075, to: 600 + (step || 0) * 90 + 60 }); },
    clear: function () { var t = T(); tone(480, t, 0.07, { type: 'triangle', v: 0.055, to: 360 }); tone(340, t + 0.05, 0.07, { type: 'triangle', v: 0.045, to: 260 }); },
    good: function () { var t = T(); tone(659.25, t, 0.12, { type: 'triangle', v: 0.085 }); tone(987.77, t + 0.07, 0.16, { type: 'triangle', v: 0.075 }); noise(t, 0.04, { freq: 4200, v: 0.02 }); },
    perfect: function () { var t = T(); [783.99, 987.77, 1174.66, 1567.98].forEach(function (f, i) { tone(f, t + i * 0.055, 0.22, { type: 'triangle', v: 0.085 }); }); noise(t + 0.2, 0.14, { freq: 5200, v: 0.035 }); tone(1318.5, t + 0.24, 0.4, { type: 'sine', v: 0.035 }); },
    weak: function () { var t = T(); tone(233, t, 0.14, { type: 'square', v: 0.04, to: 180 }); noise(t, 0.08, { freq: 500, v: 0.04, type: 'lowpass' }); },
    bad: function () { var t = T(); tone(196, t, 0.16, { type: 'square', v: 0.05, to: 150 }); tone(147, t + 0.12, 0.2, { type: 'square', v: 0.045, to: 110 }); },
    walkout: function () { var t = T(); tone(494, t, 0.12, { type: 'sine', v: 0.06 }); tone(392, t + 0.11, 0.12, { type: 'sine', v: 0.055 }); tone(294, t + 0.22, 0.22, { type: 'sine', v: 0.05 }); },
    coin: function () { var t = T(); tone(1318.5, t, 0.07, { type: 'sine', v: 0.06 }); tone(1760, t + 0.055, 0.14, { type: 'sine', v: 0.055 }); },
    combo: function (n) { var t = T(); var base = 659.25; var k = Math.min(4, (n || 2) - 2); tone(base * Math.pow(1.06, k), t, 0.1, { type: 'triangle', v: 0.06 }); tone(base * 1.5 * Math.pow(1.06, k), t + 0.05, 0.12, { type: 'triangle', v: 0.05 }); },
    story: function () { seq([523.25, 659.25, 783.99, 1046.5], 0.12, 0.34, { type: 'sine', v: 0.07 }); seq([523.25, 659.25, 783.99, 1046.5], 0.12, 0.12, { type: 'triangle', v: 0.03 }); },
    letter: function () { var t = T(); noise(t, 0.22, { freq: 2600, v: 0.03, type: 'highpass' }); [392.0, 493.88, 587.33].forEach(function (f) { tone(f, t + 0.15, 0.9, { type: 'sine', v: 0.045, a: 0.08 }); }); tone(783.99, t + 0.55, 0.7, { type: 'sine', v: 0.035, a: 0.06 }); },
    ach: function () { var t = T(); [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, t + i * 0.09, 0.3, { type: 'triangle', v: 0.075 }); }); tone(261.63, t, 0.7, { type: 'sine', v: 0.05, a: 0.05 }); noise(t + 0.36, 0.18, { freq: 5000, v: 0.03 }); },
    dayStart: function () { var t = T(); tone(659.25, t, 0.2, { type: 'sine', v: 0.055 }); tone(783.99, t + 0.16, 0.3, { type: 'sine', v: 0.055 }); tone(1046.5, t + 0.32, 0.45, { type: 'sine', v: 0.045 }); },
    kaching: function () { var t = T(); noise(t, 0.06, { freq: 3000, v: 0.05 }); tone(1318.5, t + 0.03, 0.08, { type: 'sine', v: 0.065 }); tone(1567.98, t + 0.1, 0.2, { type: 'sine', v: 0.06 }); },
    buy: function () { var t = T(); tone(1174.66, t, 0.06, { type: 'triangle', v: 0.06 }); tone(1567.98, t + 0.05, 0.1, { type: 'triangle', v: 0.05 }); },
    error: function () { var t = T(); tone(165, t, 0.12, { type: 'square', v: 0.045 }); },
    event: function () { var t = T(); tone(440, t, 0.14, { type: 'sine', v: 0.055 }); tone(554.37, t + 0.11, 0.22, { type: 'sine', v: 0.055 }); },
    lesson: function () { var t = T(); tone(392, t, 0.16, { type: 'sine', v: 0.055 }); tone(523.25, t + 0.1, 0.2, { type: 'sine', v: 0.055 }); tone(783.99, t + 0.22, 0.3, { type: 'triangle', v: 0.045 }); },
    lid: function () { var t = T(); noise(t, 0.05, { freq: 700, v: 0.06 }); tone(240, t, 0.06, { type: 'triangle', v: 0.05 }); },
    straw: function () { var t = T(); noise(t, 0.06, { freq: 3200, v: 0.045 }); tone(880, t, 0.05, { type: 'triangle', v: 0.05, to: 1100 }); },
    shakeTick: function () { noise(T(), 0.045, { freq: 1500, v: 0.045, q: 1.6 }); },
    shakeOver: function () { var t = T(); noise(t, 0.25, { freq: 900, v: 0.08, type: 'lowpass' }); tone(300, t, 0.18, { type: 'sine', v: 0.04, to: 180 }); },
    tutorial: function () { var t = T(); tone(587.33, t, 0.1, { type: 'triangle', v: 0.055 }); tone(783.99, t + 0.08, 0.16, { type: 'triangle', v: 0.05 }); }
  };

  function play(name, arg) {
    if (!sfxOn) return;
    if (!ensure()) return;
    try {
      if (ctx.state === 'suspended') ctx.resume();
      var f = lib[name];
      if (f) f(arg);
    } catch (e) {}
  }

  // ---------- 背景音乐：五声音阶随机漫步 + 低音根音 ----------
  function sched() {
    if (!ctx || !musicTimer) return;
    var step = musicMode === 'service' ? 0.40 : 0.54;
    var t = ctx.currentTime;
    if (nextT < t) nextT = t + 0.05;
    while (nextT < t + 0.55) {
      var density = musicMode === 'service' ? 0.80 : 0.62;
      if (Math.random() < density) {
        var dir = Math.random() < 0.5 ? -1 : 1;
        walk = Math.max(0, Math.min(SCALE.length - 1, walk + dir * (Math.random() < 0.28 ? 2 : 1)));
        var f = SCALE[walk];
        tone(f, nextT, 0.6, { type: 'triangle', v: 0.04, dest: musicBus, a: 0.02 });
        if (Math.random() < 0.3) tone(f * 2, nextT + 0.02, 0.3, { type: 'sine', v: 0.016, dest: musicBus });
      }
      if (stepI % 4 === 0) {
        var rf = ROOTS[(stepI / 4 | 0) % 4];
        tone(rf, nextT, 1.8, { type: 'sine', v: 0.05, dest: musicBus, a: 0.05 });
        tone(rf * 2, nextT, 1.2, { type: 'sine', v: 0.018, dest: musicBus, a: 0.05 });
        if (musicMode === 'service') noise(nextT + step * 1.9, 0.04, { freq: 5200, v: 0.012, dest: musicBus });
      }
      nextT += step; stepI++;
    }
  }
  // ---------- 导入曲目（window.SONG 音符表 → WebAudio 合成，循环播放） ----------
  var songEvents = null, songTimer = null, songIdx = 0, songT0 = 0, songDur = 0, songStep = 0;
  var songBuiltFrom = null;
  var hiddenPaused = false, songResume = null;

  function buildSong() {
    var S = window.SONG; if (!S) return;
    if (songBuiltFrom === S && songEvents) return;
    songBuiltFrom = S;
    songStep = 60 / S.bpm / (S.spb || 8);
    songDur = (S.steps || 0) * songStep;
    var ev = [];
    S.parts.forEach(function (p) {
      var n = p.notes;
      for (var i = 0; i < n.length; i += 4) ev.push({ t: n[i] * songStep, d: n[i + 1] * songStep, p: n[i + 2], v: n[i + 3], k: p.inst });
    });
    ev.sort(function (a, b) { return a.t - b.t; });
    songEvents = ev;
  }
  function playNote(e, when) {
    var v = Math.pow(e.v / 127, 1.4);
    var f = 440 * Math.pow(2, (e.p - 69) / 12);
    var dest = musicBus;
    if (e.k === 'marimba') {
      tone(f, when, 0.42, { type: 'sine', v: 0.15 * v, a: 0.003, dest: dest });
      tone(f * 4, when, 0.10, { type: 'sine', v: 0.045 * v, a: 0.002, dest: dest });
      tone(f * 2, when, 0.16, { type: 'triangle', v: 0.04 * v, a: 0.002, dest: dest });
      noise(when, 0.012, { freq: 3000, v: 0.02 * v, dest: dest });
    } else if (e.k === 'bass') {
      tone(f, when, Math.min(1.1, e.d * 0.96 + 0.04), { type: 'triangle', v: 0.19 * v, a: 0.006, dest: dest });
      tone(f * 2, when, 0.25, { type: 'sine', v: 0.05 * v, a: 0.004, dest: dest });
    } else if (e.k === 'piano') {
      var d = Math.min(1.25, e.d + 0.3);
      tone(f, when, d, { type: 'triangle', v: 0.125 * v, a: 0.004, dest: dest });
      tone(f * 2, when, d * 0.55, { type: 'sine', v: 0.052 * v, a: 0.003, dest: dest });
      tone(f * 3, when, d * 0.3, { type: 'sine', v: 0.02 * v, a: 0.002, dest: dest });
    } else if (e.k === 'drum') {
      if (e.p === 69 || e.p === 82 || e.p === 70) {
        noise(when, 0.045, { type: 'highpass', freq: 5200, v: 0.05 * v, dest: dest });
      } else if (e.p === 81 || e.p === 80) {
        tone(5200, when, 0.5, { type: 'sine', v: 0.03 * v, dest: dest });
        tone(7900, when, 0.25, { type: 'sine', v: 0.012 * v, dest: dest });
      } else if (e.p === 39 || e.p === 37) {
        noise(when, 0.03, { type: 'bandpass', freq: 1500, q: 0.8, v: 0.075 * v, dest: dest });
        noise(when + 0.022, 0.03, { type: 'bandpass', freq: 1300, q: 0.8, v: 0.065 * v, dest: dest });
        noise(when + 0.044, 0.05, { type: 'bandpass', freq: 1100, q: 0.7, v: 0.06 * v, dest: dest });
      } else if (e.p === 36 || e.p === 35) {
        tone(140, when, 0.16, { type: 'sine', v: 0.2 * v, to: 45, dest: dest });
      } else if (e.p === 38 || e.p === 40) {
        noise(when, 0.09, { freq: 1900, v: 0.07 * v, dest: dest });
      } else {
        noise(when, 0.04, { freq: 6000, v: 0.04 * v, dest: dest });
      }
    } else {
      tone(f, when, Math.min(1, e.d + 0.1), { type: 'sine', v: 0.1 * v, a: 0.01, dest: dest });
    }
  }
  function songSched() {
    if (!ctx || !songTimer || !songEvents) return;
    var now = ctx.currentTime, guard = 0;
    while (songIdx < songEvents.length && guard++ < 400) {
      var e = songEvents[songIdx];
      var when = songT0 + e.t;
      if (when > now + 0.45) break;
      if (when > now - 0.03) playNote(e, when);
      songIdx++;
    }
    if (songIdx >= songEvents.length) { songT0 += songDur; songIdx = 0; }
  }
  function startSong(mode) {
    if (!window.SONG || !ctx) return false;
    buildSong();
    if (!songEvents || !songEvents.length) return false;
    if (songTimer && musicMode === mode) return true;
    musicMode = mode;
    try { musicBus.gain.setTargetAtTime(mode === 'service' ? 1.0 : 0.82, ctx.currentTime, 0.25); } catch (e) { musicBus.gain.value = 0.9; }
    if (!songTimer) {
      if (songResume && songResume.mode === mode) {
        // 从后台回来：接着刚才的位置放
        songIdx = songResume.idx;
        songT0 = ctx.currentTime - songResume.pos;
        songResume = null;
      } else {
        songIdx = 0; songT0 = ctx.currentTime + 0.2;
      }
      songTimer = setInterval(songSched, 70);
    }
    return true;
  }

  function startSynthMusic(mode) {
    if (!musicOn) { stopMusic(); return; }
    if (!ensure()) return;
    try { if (ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume(); } catch (e) {}
    if (window.SONG) {
      if (startSong(mode)) { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } return; }
    }
    if (musicTimer && musicMode === mode) return;
    musicMode = mode;
    if (!musicTimer) { nextT = ctx.currentTime + 0.1; musicTimer = setInterval(sched, 200); }
  }

  // ---------- 场景 MP3 优先：music/<场景>.mp3 有文件就放文件，没有就退回 startSynthMusic ----------
  var MP_FILES = {
    title:        ['music/title.mp3', 'music/title.m4a'],
    prep:         ['music/prep.mp3', 'music/prep.m4a', 'music/title.mp3'],
    service:      ['music/service.mp3', 'music/service.m4a'],
    service_fest: ['music/service_fest.mp3', 'music/service.mp3', 'music/service.m4a'],
    service_rain: ['music/service_rain.mp3', 'music/service.mp3', 'music/service.m4a'],
    close:        ['music/close.mp3', 'music/close.m4a'],
    close_loss:   ['music/close_loss.mp3', 'music/close.mp3', 'music/close.m4a'],
    story:        ['music/story.mp3', 'music/story.m4a'],
    letter:       ['music/letter.mp3', 'music/letter.m4a'],
    town:         ['music/town.mp3', 'music/town_win.mp3'],
    lesson:       ['music/lesson.mp3'],
    event:        ['music/event.mp3']
  };
  var mpCache = {}, mpCur = null, mpToken = 0, mpScene = null;

  function mpFiles(scene) {
    var custom = window.MUSIC_FILES && window.MUSIC_FILES[scene];
    if (custom) return Array.isArray(custom) ? custom : [custom];
    return MP_FILES[scene] || [];
  }
  function mpLoad(url, cb) {
    var c = mpCache[url];
    if (c && c.buf) { cb(c.buf); return; }
    if (c && c.err) { cb(null); return; }
    if (c && c.wait) { c.wait.push(cb); return; }
    c = mpCache[url] = { wait: [cb] };
    var called = false;
    var done = function (buf) {
      if (called) return; called = true;
      if (buf) c.buf = buf; else c.err = true;
      var w = c.wait; c.wait = null; (w || []).forEach(function (f) { try { f(buf); } catch (e) {} });
    };
    try {
      var real = (window.EMBED_MUSIC && window.EMBED_MUSIC[url]) || url;   // 单文件版：内嵌的 data URL
      fetch(real).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.arrayBuffer(); })
        .then(function (ab) {
          var pr = ctx.decodeAudioData(ab, function (b) { done(b); }, function () { done(null); });
          if (pr && pr.then) pr.then(function (b) { done(b); }).catch(function () { done(null); });
        }).catch(function () { done(null); });
    } catch (e) { done(null); }
  }
  function mpStop(fade) {
    if (!mpCur || !ctx) return;
    var cur = mpCur; mpCur = null;
    try {
      var t = ctx.currentTime, f = fade == null ? 0.25 : fade;
      if (f > 0) {
        cur.gain.gain.cancelScheduledValues(t);
        cur.gain.gain.setValueAtTime(cur.gain.gain.value || 0.9, t);
        cur.gain.gain.linearRampToValueAtTime(0.0001, t + f);
        cur.src.stop(t + f + 0.05);
      } else cur.src.stop();
    } catch (e) {}
  }
  function mpStart(buf, key, url) {
    var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    var g = ctx.createGain();
    var t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.9, t + 0.35);
    src.connect(g); g.connect(musicBus);
    src.start(t);
    mpCur = { key: key, src: src, gain: g, url: url || null };
    mpScene = key;
  }
  function playScene(scene, synthMode) {
    if (!musicOn) { stopMusic(); return; }
    if (!ensure()) return;
    try { if (ctx.state !== 'running' && ctx.state !== 'closed' && !hiddenPaused) ctx.resume(); } catch (e) {}
    if (mpCur && mpCur.key === scene) return;   // 同一场景正在放 MP3：保持（后台回来也是）
    var token = ++mpToken;
    var list = mpFiles(scene);
    if (!list.length) { mpScene = null; mpStop(0.25); startSynthMusic(synthMode || 'prep'); return; }
    var tryAt = function (i) {
      if (token !== mpToken) return;
      if (i >= list.length) { mpScene = null; mpStop(0.25); startSynthMusic(synthMode || 'prep'); return; }
      mpLoad(list[i], function (buf) {
        if (token !== mpToken) return;
        if (!buf) { tryAt(i + 1); return; }
        if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
        if (songTimer) { clearInterval(songTimer); songTimer = null; }
        musicMode = null; songResume = null;
        if (mpCur && mpCur.url === list[i]) { mpCur.key = scene; mpScene = scene; return; }  // 同一首歌：跨场景连续播放，不重头
        mpStop(0.3);
        mpStart(buf, scene, list[i]);
      });
    };
    tryAt(0);
  }
  // 旧接口保留：按屏幕给个默认场景
  function startMusic(mode) { playScene(mode === 'service' ? 'service' : 'prep', mode); }

  function stopMusic() {
    mpToken++;
    mpStop(0.12); mpScene = null;
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (songTimer) { clearInterval(songTimer); songTimer = null; }
    musicMode = null; songResume = null;
  }

  // ---------- 切后台 / 锁屏 / 隐藏时暂停，回来接着放 ----------
  function pauseAll() {
    if (!ctx || hiddenPaused) return;
    hiddenPaused = true;
    if (songTimer && songT0 != null && songDur > 0) {
      var pos = ctx.currentTime - songT0;
      if (pos >= 0 && pos < songDur) songResume = { mode: musicMode, pos: pos, idx: songIdx };
    }
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (songTimer) { clearInterval(songTimer); songTimer = null; }
    musicMode = null;
    try { if (ctx.state === 'running') ctx.suspend(); } catch (e) {}
  }
  function resumeAll() {
    if (!hiddenPaused) return;
    hiddenPaused = false;
    if (!ctx) return;
    try { ctx.resume(); } catch (e) {}
    if (window.UI && window.UI.syncAudio) window.UI.syncAudio();
  }
  function hardStop() {
    // 页面真的要走了：停掉所有计时器并挂起音频
    hiddenPaused = true; songResume = null;
    mpToken++; mpStop(0); mpScene = null;
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (songTimer) { clearInterval(songTimer); songTimer = null; }
    musicMode = null;
    try { if (ctx && ctx.state === 'running') ctx.suspend(); } catch (e) {}
  }
  try {
    document.addEventListener('visibilitychange', function () { if (document.hidden) pauseAll(); else resumeAll(); });
    window.addEventListener('pagehide', hardStop);
    window.addEventListener('freeze', hardStop);
    document.addEventListener('resume', function () { resumeAll(); });
  } catch (e) {}

  function setSfx(on) { sfxOn = window.__MUTE ? false : !!on; }
  function setMusic(on) { musicOn = window.__MUTE ? false : !!on; if (!musicOn) stopMusic(); }
  function unlock() { if (!ensure()) return; try { if (ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume(); } catch (e) {} }

  return { play: play, setSfx: setSfx, setMusic: setMusic, startMusic: startMusic, playScene: playScene, stopMusic: stopMusic, unlock: unlock, pause: pauseAll, resume: resumeAll, mpInfo: function () { return { scene: mpScene, cur: mpCur ? mpCur.key : null, url: mpCur ? mpCur.url : null, cached: Object.keys(mpCache).map(function (k) { return k + ':' + (mpCache[k].buf ? 'ok' : mpCache[k].err ? 'miss' : '?'); }) }; }, isMusic: function () { return musicOn; }, songInfo: function () { return { has: !!window.SONG, built: !!songEvents, ev: songEvents ? songEvents.length : 0, idx: songIdx, dur: songDur, running: !!songTimer, ctx: ctx ? ctx.state : 'none', hidden: hiddenPaused, mode: musicMode }; } };
})();
