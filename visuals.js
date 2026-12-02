/* ============================================================
   azure IM — generative visuals (progressive enhancement)
   Azure currents — flow field behind the quote band.
   Runs only while on-screen and respects reduced-motion.
   ============================================================ */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function whenVisible(el, cb) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { cb(e.isIntersecting); });
    }, { threshold: 0.04 }).observe(el);
  }

  /* ---------------- Azure currents ---------------- */
  (function () {
    var c = document.querySelector("[data-currents]");
    if (!c) return;
    var ctx = c.getContext("2d"), DPR = Math.min(2, window.devicePixelRatio || 1);
    var W, H, P = [], N, running = false, raf = 0;
    function size() {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * DPR; c.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.fillStyle = "#0c1830"; ctx.fillRect(0, 0, W, H);
    }
    function reset(p) { p.x = Math.random() * W; p.y = Math.random() * H; p.life = 40 + Math.random() * 140; p.c = Math.random(); }
    function init() { size(); N = Math.min(600, Math.floor(W * 0.9)); P = []; for (var i = 0; i < N; i++) { var p = {}; reset(p); P.push(p); } }
    function field(x, y, t) { var s = 0.0016; return Math.sin(x * s + t * 0.00028) * 1.5 + Math.cos(y * s * 1.3 - t * 0.00019) * 1.4 + Math.sin((x + y) * s * 0.6) * 1.1; }
    function frame(t) {
      if (!running) return;
      ctx.fillStyle = "rgba(12,24,48,0.05)"; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i], a = field(p.x, p.y, t), nx = p.x + Math.cos(a) * 1.7, ny = p.y + Math.sin(a) * 1.7;
        var col = p.c < 0.5 ? "74,163,216" : (p.c < 0.82 ? "143,208,238" : "42,127,184");
        ctx.strokeStyle = "rgba(" + col + ",0.16)"; ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
        p.x = nx; p.y = ny; p.life--;
        if (p.life < 0 || p.x < 0 || p.x > W || p.y < 0 || p.y > H) reset(p);
      }
      raf = requestAnimationFrame(frame);
    }
    init();
    window.addEventListener("resize", init);
    if (reduced) return;
    whenVisible(c, function (on) {
      if (on && !running) { running = true; raf = requestAnimationFrame(frame); }
      else if (!on && running) { running = false; cancelAnimationFrame(raf); }
    });
  })();
})();
