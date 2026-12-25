/* 《街角茶饮铺》小游戏：小料合成（合成大西瓜式 · 杯型场景） v2.0
   - 一颗大奶茶杯：杯口宽、杯底窄，小料掉进杯里，同级相碰合成更大的料，一路合到「大满贯」
   - 弹性物理（回弹 0.28）+ 挤压回弹动画，Q 弹
   - 每天按分数换零花钱（每日上限 ¥60），最高分存档
*/
window.MINIGAME = (function () {
  var LEVELS = [
    { id: 't_sago',      name: '西米',   r: 13,   c1: '#FFFBF1', c2: '#EADFC4', ink: '#7A6A4E' },
    { id: 't_pearl',     name: '珍珠',   r: 17,   c1: '#5A4030', c2: '#2E2118', ink: '#FFF4E0' },
    { id: 't_coconut',   name: '椰果',   r: 21.5, c1: '#FFFDF4', c2: '#EFE2C4', ink: '#6B5A3C' },
    { id: 't_redbean',   name: '红豆',   r: 26,   c1: '#B65248', c2: '#7E2F28', ink: '#FFF0E4' },
    { id: 't_taro',      name: '芋圆',   r: 31,   c1: '#D9B8E8', c2: '#A981C2', ink: '#4A2E5C' },
    { id: 't_grass',     name: '仙草',   r: 36.5, c1: '#4C4744', c2: '#232020', ink: '#F3EADB' },
    { id: 't_pudding',   name: '布丁',   r: 42.5, c1: '#FBDD86', c2: '#E0A64E', ink: '#5E3B0E' },
    { id: 't_milkfoam',  name: '奶盖',   r: 49,   c1: '#FFFFFF', c2: '#E9DCC0', ink: '#6E5F46' },
    { id: 't_cheese',    name: '芝士',   r: 56,   c1: '#FAE7A6', c2: '#DDB055', ink: '#5E3B0E' },
    { id: 't_freshmilk', name: '鲜奶',   r: 64,   c1: '#FFFFFF', c2: '#DDE8F0', ink: '#4C6273' },
    { id: 't_pearl',     name: '大满贯', r: 73,   c1: '#F2A07A', c2: '#C14E36', ink: '#FFF6E6' }
  ];
  // 难度：球体统一放大 12%，杯子收窄
  LEVELS.forEach(function (L) { L.r = Math.round(L.r * 1.16 * 10) / 10; });
  var W = 340, H = 470;
  // 杯型几何（setup 里按画布大小算）
  var cx = 170, rimY = 40, bottomY = 462, topHalf = 150, botHalf = 98, LINE = 78;
  var WALL_E = 0.30;    // 杯壁回弹
  var PAIR_E = 0.26;    // 球与球回弹（Q 弹的关键）

  var st = null;
  var raf = null, lastT = 0;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function halfAt(y) {
    var k = clamp((y - rimY) / (bottomY - rimY), 0, 1);
    return topHalf + (botHalf - topHalf) * k;
  }

  function open() {
    var s = window.S;
    if (!s) return;
    var best = (s.mini && s.mini.best) || 0;
    UI.openModal(
      '<div class="mg-head"><h3>小料合成</h3><span class="mg-sub">同级相碰就合成 · 堆过线 2 秒就满杯</span></div>' +
      '<div class="mg-score"><div><span>得分</span><b id="mgScore">0</b></div><div><span>最高</span><b id="mgBest">' + best + '</b></div></div>' +
      '<div class="mg-wrap"><canvas id="mgCanvas"></canvas>' +
        '<div class="mg-over hidden" id="mgOver"></div>' +
      '</div>' +
      '<p class="mg-tip">拖动摆好位置，松手丢进杯子（也可用 ← → 移动、空格丢下）</p>' +
      '<div class="modal-btns"><button class="btn" onclick="UI.closeModal()">关闭</button><button class="btn primary" id="mgRestart" onclick="MINIGAME.restart()">重来一局</button></div>'
    );
    setup();
  }

  function setup() {
    var cv = document.getElementById('mgCanvas');
    if (!cv) return;
    var modalBox = cv.closest('.modal-box');
    if (modalBox) modalBox.classList.add('mg-modal');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var avail = (modalBox ? modalBox.clientWidth - 36 : 320);
    var cw = clamp(Math.floor(avail), 260, 380);
    W = cw; H = Math.round(cw * 1.22);
    // 杯型：杯口在 rimY，杯底在 bottomY
    cx = W / 2;
    rimY = Math.round(H * 0.135);
    bottomY = H - Math.round(H * 0.018);
    topHalf = W * 0.395;
    botHalf = W * 0.232;
    LINE = rimY + Math.round(H * 0.085);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cv.style.touchAction = 'none';
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    st = { cv: cv, ctx: ctx, balls: [], score: 0, over: false, overPending: 0,
           aim: cx, nextLv: nextLevel(), shootCool: 0, fx: [], t: 0, id: 1, dragging: false, nf: 0, lastDms: 0 };

    cv.addEventListener('pointerdown', function (e) { e.preventDefault(); st.dragging = true; aimFromEvent(e); bindMove(true); });
    cv.addEventListener('pointermove', function (e) { if (st.dragging) { e.preventDefault(); aimFromEvent(e); } });
    cv.addEventListener('pointerup', function (e) { if (st.dragging) { e.preventDefault(); st.dragging = false; drop(); } });
    cv.addEventListener('pointercancel', function () { st.dragging = false; bindMove(false); });

    updateHud();
    lastT = 0;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }

  var moveHandler = null;
  function bindMove(on) {
    if (moveHandler) { window.removeEventListener('pointermove', moveHandler); moveHandler = null; }
    if (on) {
      moveHandler = function (e) { if (st && st.dragging) aimFromEvent(e); };
      window.addEventListener('pointermove', moveHandler);
      window.addEventListener('pointerup', function once() { window.removeEventListener('pointerup', once); bindMove(false); });
    }
  }
  function aimFromEvent(e) {
    var r = st.cv.getBoundingClientRect();
    st.aim = clamp(e.clientX - r.left, 20, W - 20);
  }

  // 掉落权重：小料多、大料少（难度调高）
  function nextLevel() {
    var r = Math.random();
    if (r < 0.36) return 0;      // 西米
    if (r < 0.68) return 1;      // 珍珠
    if (r < 0.86) return 2;      // 椰果
    if (r < 0.96) return 3;      // 红豆
    return 4;                     // 芋圆（偶尔来个大的）
  }

  function drop() {
    if (!st || st.over) return;
    var lv = st.nextLv, r = LEVELS[lv].r;
    var hw = halfAt(LINE + r);
    var x = clamp(st.aim, cx - hw + r + 1, cx + hw - r - 1);
    st.balls.push({ id: st.id++, lv: lv, x: x, y: LINE + r * 0.15, vx: 0, vy: 0, r: r, age: 0, pop: 0.35, sq: 0.25 });
    st.nextLv = nextLevel();
    st.shootCool = 0.28;
    if (window.SFX) try { SFX.play('pick', 1); } catch (e) {}
  }

  function merge(a, b) {
    var nlv = Math.min(a.lv + 1, LEVELS.length - 1);
    var L = LEVELS[nlv];
    var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    var nb = { id: st.id++, lv: nlv, x: mx, y: my, vx: (a.vx + b.vx) * 0.35, vy: (a.vy + b.vy) * 0.35 - 90, r: L.r, age: 0, pop: 0.45, sq: 0.45 };
    st.fx.push({ x: mx, y: my, t: 0, txt: '+' + (nlv + 1) * 10 });
    st.score += (nlv + 1) * 10;
    if (window.SFX) try { SFX.play(nlv >= 6 ? 'perfect' : 'good', nlv); } catch (e) {}
    return nb;
  }

  function step(dt) {
    var balls = st.balls;
    st.t += dt;
    if (st.shootCool > 0) st.shootCool -= dt;
    // 运动积分
    for (var i = 0; i < balls.length; i++) {
      var b = balls[i];
      b.age += dt;
      b.vy += 1650 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt;
      b.vx *= Math.pow(0.994, dt * 60);
      if (b.pop > 0) b.pop = Math.max(0, b.pop - dt * 2.2);
      if (b.sq > 0) b.sq = Math.max(0, b.sq - dt * 4.2);
    }
    // 迭代解碰撞（5 轮，Q 弹）
    for (var it = 0; it < 5; it++) {
      for (var a = 0; a < balls.length; a++) {
        for (var c = a + 1; c < balls.length; c++) {
          var A = balls[a], B = balls[c];
          var dx = B.x - A.x, dy = B.y - A.y;
          var d2 = dx * dx + dy * dy, minD = A.r + B.r;
          if (d2 >= minD * minD || d2 === 0) continue;
          var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = minD - d;
          A.x -= nx * ov * 0.5; A.y -= ny * ov * 0.5;
          B.x += nx * ov * 0.5; B.y += ny * ov * 0.5;
          var rvx = B.vx - A.vx, rvy = B.vy - A.vy;
          var vn = rvx * nx + rvy * ny;
          if (vn < 0) {
            var j = -(1 + PAIR_E) * vn * 0.5;
            A.vx -= nx * j; A.vy -= ny * j;
            B.vx += nx * j; B.vy += ny * j;
            // 切向摩擦（让球堆更稳）
            var tx = -ny, ty = nx, vt = (B.vx - A.vx) * tx + (B.vy - A.vy) * ty;
            A.vx += tx * vt * 0.16; A.vy += ty * vt * 0.16;
            B.vx -= tx * vt * 0.16; B.vy -= ty * vt * 0.16;
            // 挤压动效：撞得越狠压得越扁
            var sqz = clamp(-vn / 420, 0.06, 0.42);
            A.sq = Math.max(A.sq, sqz); B.sq = Math.max(B.sq, sqz);
          }
        }
      }
      // 杯壁（上宽下窄的斜边）
      for (var k = 0; k < balls.length; k++) {
        var q = balls[k];
        var hw = halfAt(q.y);
        var lx = cx - hw + q.r, rx = cx + hw - q.r;
        if (q.x < lx) { q.x = lx; if (q.vx < 0) { q.vx = -q.vx * WALL_E; q.sq = Math.max(q.sq, 0.2); } }
        if (q.x > rx) { q.x = rx; if (q.vx > 0) { q.vx = -q.vx * WALL_E; q.sq = Math.max(q.sq, 0.2); } }
        if (q.y + q.r > bottomY) {
          q.y = bottomY - q.r;
          if (q.vy > 0) {
            if (q.vy > 160) { q.sq = Math.max(q.sq, clamp(q.vy / 1400, 0.12, 0.4)); if (window.SFX && Math.random() < 0.35) try { SFX.play('click', 0); } catch (e) {} }
            q.vy = -q.vy * WALL_E;
          }
          q.vx *= 0.92;
        }
      }
    }
    // 合成：同级球一碰就合（留 2px 容差，触碰即合）
    var merged = false;
    outer: for (var i2 = 0; i2 < balls.length; i2++) {
      for (var j2 = i2 + 1; j2 < balls.length; j2++) {
        var P = balls[i2], Q = balls[j2];
        if (P.lv !== Q.lv) continue;
        if (P.lv >= LEVELS.length - 1) continue;   // 最高级不再合成（避免无限递归）
        var ddx = Q.x - P.x, ddy = Q.y - P.y, lim = P.r + Q.r + 2;
        if (ddx * ddx + ddy * ddy < lim * lim) {
          var nb = merge(P, Q);
          balls.splice(j2, 1); balls.splice(i2, 1);
          balls.push(nb);
          merged = true;
          break outer;
        }
      }
    }
    if (merged) { step(0); return; }   // 连锁合并（dt=0：只解位置与再判合成）

    // 结束判定：有球停在警戒线以上超过 2 秒
    var danger = false;
    for (var m = 0; m < balls.length; m++) {
      var e = balls[m];
      if (e.age > 1.0 && (e.y - e.r) < LINE - 2) { danger = true; break; }   // 停在线上的球超过 2 秒就算满杯（不再看速度，避免在堆上抖动永远不判）
    }
    if (danger) { st.overPending += dt; if (st.overPending > 2.0) gameOver(); }
    else st.overPending = Math.max(0, st.overPending - dt * 2);

    for (var f = st.fx.length - 1; f >= 0; f--) { st.fx[f].t += dt; if (st.fx[f].t > 0.9) st.fx.splice(f, 1); }
  }

  function gameOver() {
    if (st.over) return;
    st.over = true;
    var s = window.S; if (!s) return;
    if (!s.mini) s.mini = { best: 0, day: s.day, got: 0 };
    if (s.mini.day !== s.day) { s.mini.day = s.day; s.mini.got = 0; }
    if (st.score > (s.mini.best || 0)) s.mini.best = st.score;
    var cap = Math.max(0, 60 - (s.mini.got || 0));
    var reward = Math.min(cap, Math.floor(st.score / 10));
    s.money = G.r1((s.money || 0) + reward);
    s.mini.got = G.r1((s.mini.got || 0) + reward);
    try { G.save(); } catch (e) {}
    // 钱入账后立刻刷新顶部金额（弹窗挡着也要能看见）
    if (window.UI && UI.refreshHud) { try { UI.refreshHud(); } catch (e) {} }
    if (window.UI && UI.toast && reward > 0) { try { UI.toast('零花钱 +¥' + reward + '，余额 ¥' + G.fmt(s.money), 'good'); } catch (e) {} }
    var el = document.getElementById('mgOver');
    if (el) {
      el.innerHTML = '<div class="mg-over-box"><h3>满杯啦！</h3><p>得分 <b>' + st.score + '</b> · 最高 ' + s.mini.best + '</p>' +
        '<p class="mg-reward">获得 ¥' + reward + ' 零花钱' + (cap === 0 ? '（今日奖励已达上限）' : '（今日还可拿 ¥' + G.fmt(Math.max(0, 60 - s.mini.got)) + '）') + '</p>' +
        '<p class="mg-bal">已入账 · 现有 ¥' + G.fmt(s.money) + '</p>' +
        '<div class="mg-over-btns"><button class="btn" onclick="UI.closeModal()">回店里</button><button class="btn primary" onclick="MINIGAME.restart()">再来一局</button></div></div>';
      el.classList.remove('hidden');
    }
    if (window.SFX) try { SFX.play('story'); } catch (e) {}
    updateHud();
  }

  function updateHud() {
    var sc = document.getElementById('mgScore'); if (sc) sc.textContent = st.score;
    var sb = document.getElementById('mgBest'); if (sb && window.S && S.mini) sb.textContent = Math.max(S.mini.best || 0, st.score);
  }

  /* ---------- 绘制 ---------- */
  function cupPath(c, inset) {
    // 杯身梯形（上宽下窄），四角微圆
    var t = topHalf + (inset || 0), b = botHalf + (inset || 0);
    var rt = rimY, rb = bottomY, r = 16;
    c.beginPath();
    c.moveTo(cx - t, rt);
    c.lineTo(cx + t, rt);
    c.lineTo(cx + b + 4, rb - r);
    c.quadraticCurveTo(cx + b, rb, cx + b - r, rb);
    c.lineTo(cx - b + r, rb);
    c.quadraticCurveTo(cx - b, rb, cx - b - 4, rb - r);
    c.closePath();
  }

  function draw() {
    var c = st.ctx;
    c.clearRect(0, 0, W, H);

    // 杯后阴影
    c.save();
    c.fillStyle = 'rgba(120,95,55,.10)';
    c.beginPath(); c.ellipse(cx, bottomY + 3, botHalf + 16, 9, 0, 0, Math.PI * 2); c.fill();
    c.restore();

    // 杯壁（玻璃感）
    cupPath(c, 9);
    var gw = c.createLinearGradient(0, rimY, 0, bottomY);
    gw.addColorStop(0, '#FFFDF6'); gw.addColorStop(0.55, '#FBF3E1'); gw.addColorStop(1, '#F4E7CD');
    c.fillStyle = gw; c.fill();
    c.strokeStyle = '#6B5C42'; c.lineWidth = 2.4; c.stroke();

    // 奶茶液面（杯内）
    c.save();
    cupPath(c, 0);
    c.clip();
    var gl = c.createLinearGradient(0, rimY, 0, bottomY);
    gl.addColorStop(0, '#F8EEDB'); gl.addColorStop(0.5, '#F1E0C0'); gl.addColorStop(1, '#E7CFA4');
    c.fillStyle = gl; c.fillRect(0, rimY, W, H);
    // 液面高光
    c.fillStyle = 'rgba(255,255,255,.45)';
    c.beginPath(); c.ellipse(cx, rimY + 6, topHalf * 0.92, 9, 0, 0, Math.PI * 2); c.fill();
    // 杯右侧反光
    c.fillStyle = 'rgba(255,255,255,.28)';
    c.beginPath(); c.moveTo(cx + topHalf * 0.72, rimY + 10); c.lineTo(cx + topHalf * 0.86, rimY + 10);
    c.lineTo(cx + botHalf * 0.86 + 6, bottomY - 12); c.lineTo(cx + botHalf * 0.55, bottomY - 12); c.closePath(); c.fill();
    c.restore();

    // 警戒线
    c.save();
    c.strokeStyle = st.overPending > 0 ? 'rgba(201,86,66,.9)' : 'rgba(150,130,95,.5)';
    c.setLineDash([6, 5]); c.lineWidth = 1.5;
    var hwL = halfAt(LINE);
    c.beginPath(); c.moveTo(cx - hwL + 3, LINE); c.lineTo(cx + hwL - 3, LINE); c.stroke();
    c.restore();

    // 杯口（厚边）
    c.save();
    c.fillStyle = '#FFFDF7'; c.strokeStyle = '#6B5C42'; c.lineWidth = 2.2;
    c.beginPath();
    if (c.roundRect) c.roundRect(cx - topHalf - 6, rimY - 10, topHalf * 2 + 12, 15, 7);
    else c.rect(cx - topHalf - 6, rimY - 10, topHalf * 2 + 12, 15);
    c.fill(); c.stroke();
    // 杯口上的小字
    c.fillStyle = 'rgba(107,92,66,.75)'; c.font = '700 9px -apple-system, "PingFang SC", sans-serif'; c.textAlign = 'center';
    c.fillText('一 叶 茶 铺', cx, rimY + 1);
    c.restore();

    // 吸管（斜插在杯口右侧）
    c.save();
    c.strokeStyle = '#C97B4A'; c.lineWidth = 5.5; c.lineCap = 'round';
    c.globalAlpha = 0.92;
    c.beginPath(); c.moveTo(cx + topHalf * 0.42, rimY + 30); c.lineTo(cx + topHalf * 0.62, rimY - 26); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(cx + topHalf * 0.40, rimY + 26); c.lineTo(cx + topHalf * 0.60, rimY - 27); c.stroke();
    c.restore();

    // 球
    for (var i = 0; i < st.balls.length; i++) drawBall(c, st.balls[i]);

    // 下一个（杯口上方提示）+ 落点虚线
    if (!st.over) {
      var L = LEVELS[st.nextLv];
      var ay = Math.max(L.r + 2, rimY - L.r - 5);
      c.save(); c.globalAlpha = 0.55; drawCircle(c, st.aim, ay, L.r, L); c.restore();
      if (st.dragging) {
        c.save(); c.strokeStyle = 'rgba(120,100,70,.30)'; c.setLineDash([3, 5]); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(st.aim, ay + L.r + 2); c.lineTo(st.aim, bottomY - 6); c.stroke(); c.restore();
      }
    }
    // 特效文字
    for (var f = 0; f < st.fx.length; f++) {
      var fu = st.fx[f], k = fu.t / 0.9;
      c.save(); c.globalAlpha = 1 - k; c.fillStyle = '#8A5A1E';
      c.font = '800 ' + (14 + k * 5) + 'px -apple-system, "PingFang SC", sans-serif';
      c.textAlign = 'center'; c.fillText(fu.txt, fu.x, fu.y - 8 - k * 22); c.restore();
    }
  }

  function drawBall(c, b) {
    var L = LEVELS[b.lv];
    var popS = 1 + (b.pop > 0 ? Math.sin(b.pop / 0.45 * Math.PI) * 0.09 : 0);
    // Q 弹挤压：sq 越大越扁（横向变宽、纵向变矮），回弹过程恢复
    var sx = 1 + b.sq * 0.22, sy = 1 - b.sq * 0.24;
    if (b.sq > 0 && (b.sq > 0.12)) {
      c.save();
      c.translate(b.x, b.y);
      c.scale(sx * popS, sy * popS);
      drawCircle(c, 0, 0, b.r, L);
      c.restore();
    } else {
      drawCircle(c, b.x, b.y, b.r * popS, L);
    }
  }
  function drawCircle(c, x, y, r, L) {
    var gr = c.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.15, x, y, r);
    gr.addColorStop(0, L.c1); gr.addColorStop(1, L.c2);
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = gr; c.fill();
    c.lineWidth = Math.max(1.2, r * 0.055); c.strokeStyle = 'rgba(60,48,30,.55)'; c.stroke();
    c.beginPath(); c.ellipse(x - r * 0.32, y - r * 0.38, r * 0.26, r * 0.17, -0.5, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fill();
    if (r >= 13.5) {
      c.fillStyle = L.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
      var fs = Math.max(9, Math.min(r * 0.46, 21));
      c.font = '800 ' + fs + 'px -apple-system, "PingFang SC", "Songti SC", sans-serif';
      c.fillText(L.name, x, y + r * 0.06);
    }
  }

  function frame(ts) {
    if (!st) return;
    var cv = document.getElementById('mgCanvas');
    if (!cv || !UI.modal) { stop(); return; }
    if (!lastT) lastT = ts;
    var dms = Math.min(50, ts - lastT); lastT = ts;
    var dt = dms / 1000;
    st.nf++; st.lastDms = Math.round(dms);
    if (!st.over) step(dt);
    draw();
    updateHud();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    bindMove(false);
    st = null;
  }

  function restart() {
    if (st) {
      st.balls = []; st.score = 0; st.over = false; st.overPending = 0;
      st.nextLv = nextLevel(); st.fx = []; st.shootCool = 0; st.dragging = false; st.aim = cx;
      lastT = 0;
    }
    var el = document.getElementById('mgOver'); if (el) el.classList.add('hidden');
    updateHud();
  }

  document.addEventListener('keydown', function (e) {
    if (!st || !UI.modal) return;
    if (e.key === 'ArrowLeft') { st.aim = clamp(st.aim - 16, 16, W - 16); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { st.aim = clamp(st.aim + 16, 16, W - 16); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'ArrowDown') { if (st.shootCool <= 0) drop(); e.preventDefault(); }
  });

  return {
    open: open, restart: restart, stop: stop, drop: drop,
    aim: function (x) { if (st) st.aim = x; },
    levels: LEVELS,
    _over: function () { if (st) gameOver(); },
    info: function (full) {
      return st ? { score: st.score, balls: st.balls.length, over: st.over, W: W, H: H, LINE: LINE,
        cup: { cx: cx, rimY: rimY, bottomY: bottomY, topHalf: topHalf, botHalf: botHalf },
        pend: +st.overPending.toFixed(2), nf: st.nf,
        list: full ? st.balls.map(function (b) { return { lv: b.lv, x: Math.round(b.x), y: Math.round(b.y), r: b.r, vx: Math.round(b.vx), vy: Math.round(b.vy), age: +b.age.toFixed(2) }; }) : undefined } : null;
    }
  };
})();
