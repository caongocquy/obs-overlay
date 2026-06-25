(function () {
  const ball = document.querySelector(
    ".talking-soccer-ball, .fullscreen-soccer-ball, .ball-overlay-soccer-ball"
  );
  if (!ball) return;

  ball.style.animation = "none";

  const rect = ball.getBoundingClientRect();
  const R = Math.max(rect.width, rect.height) / 2 || 34;
  const GRAVITY = 1550; // px/s^2
  const FIXED_VY = 660; // px/s
  const SPEED_X = 240; // px/s

  let x = R;
  let y = window.innerHeight - R;
  let vx = SPEED_X;
  let vy = -FIXED_VY;
  let lastTime = performance.now();
  let rotation = 0;

  function loop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.033);
    lastTime = now;
    const W = window.innerWidth;
    const H = window.innerHeight;

    vy += GRAVITY * dt;
    x += vx * dt;
    y += vy * dt;

    if (y + R >= H) {
      y = H - R;
      vy = -FIXED_VY;
    }

    if (y - R < 0) {
      y = R;
      vy = Math.abs(vy);
    }

    if (x - R <= 0) {
      x = R;
      vx = Math.abs(vx);
    }

    if (x + R >= W) {
      x = W - R;
      vx = -Math.abs(vx);
    }

    ball.style.left = x - R + "px";
    ball.style.top = y - R + "px";
    rotation += (vx / Math.max(R, 1)) * dt * 58;
    ball.style.transform = `rotate(${rotation}deg)`;
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
