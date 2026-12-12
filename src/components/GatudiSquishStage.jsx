import { useEffect, useRef } from 'react';

const CANVAS_SIZE = 380;
// Crop coordinates within 1024x939 gatudi-portrait.jpg to frame her face & shoulders cleanly
const CROP = { sx: 285, sy: 100, sw: 470, sh: 470 };
// Normalized cheek centers within the cropped square
const LEFT_CHEEK = { x: 0.36, y: 0.51 };
const RIGHT_CHEEK = { x: 0.66, y: 0.51 };

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Draws a realistic shaded pinching hand whose thumb & index finger articulate via `grip` (0=open, 1=pinched).
 */
function drawPinchHand(ctx, tipX, tipY, mirrorX, alpha, grip) {
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(tipX, tipY);
  if (mirrorX) ctx.scale(-1, 1);

  // Subtle tilt as fingers pinch & pull
  ctx.rotate(-0.28 + grip * 0.06);

  // Soft contact shadow cast onto cheek behind fingers
  const shadowGrad = ctx.createRadialGradient(14, 10, 2, 14, 10, 28);
  shadowGrad.addColorStop(0, `rgba(38, 14, 12, ${0.42 * grip})`);
  shadowGrad.addColorStop(1, 'rgba(38, 14, 12, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(14, 10, 28, 18, 0.2, 0, Math.PI * 2);
  ctx.fill();

  const openOffset = (1 - grip) * 14;

  // Curled back fingers (middle, ring, pinky) tucked behind palm
  const backFingers = [
    { x: 26, y: 20, rx: 14, ry: 8.5, rot: 0.35, dark: '#b67956', mid: '#cf916c' },
    { x: 30, y: 31, rx: 13, ry: 8, rot: 0.42, dark: '#a96c4a', mid: '#c38560' },
    { x: 35, y: 41, rx: 11, ry: 7, rot: 0.48, dark: '#9c603f', mid: '#b77954' },
  ];
  for (const f of backFingers) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    const fg = ctx.createLinearGradient(-f.rx, -f.ry, f.rx, f.ry);
    fg.addColorStop(0, f.mid);
    fg.addColorStop(1, f.dark);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(0, 0, f.rx, f.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Wrist & forearm entering diagonally from lower-right
  const armGrad = ctx.createLinearGradient(20, -10, 140, 95);
  armGrad.addColorStop(0, '#e0a57e');
  armGrad.addColorStop(0.45, '#cb8d66');
  armGrad.addColorStop(1, '#9d6241');
  ctx.fillStyle = armGrad;
  ctx.beginPath();
  ctx.moveTo(22, -6);
  ctx.quadraticCurveTo(64, 6, 165, 66);
  ctx.lineTo(132, 125);
  ctx.quadraticCurveTo(50, 62, 14, 34);
  ctx.closePath();
  ctx.fill();

  // Soft warm rim highlight along top edge of forearm/hand
  ctx.strokeStyle = 'rgba(255, 224, 194, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, -5);
  ctx.quadraticCurveTo(66, 8, 160, 65);
  ctx.stroke();

  // Index finger reaching over top of cheek to pinch
  ctx.save();
  ctx.translate(0, -openOffset * 0.75);
  const idxGrad = ctx.createLinearGradient(-4, -22, 34, 8);
  idxGrad.addColorStop(0, '#f0be99');
  idxGrad.addColorStop(0.55, '#da9d76');
  idxGrad.addColorStop(1, '#b67854');
  ctx.fillStyle = idxGrad;
  ctx.beginPath();
  ctx.moveTo(32, -8);
  ctx.bezierCurveTo(18, -22, 0, -18, -3, -6);
  ctx.bezierCurveTo(-4, 1, 5, 4, 15, 1);
  ctx.bezierCurveTo(24, -2, 30, 4, 36, 10);
  ctx.closePath();
  ctx.fill();

  // Index fingernail
  ctx.fillStyle = 'rgba(255, 228, 214, 0.78)';
  ctx.beginPath();
  ctx.ellipse(2, -9, 4.5, 2.8, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Thumb pressing up from underneath cheek
  ctx.save();
  ctx.translate(0, openOffset * 0.65);
  const thumbGrad = ctx.createLinearGradient(-4, 2, 36, 36);
  thumbGrad.addColorStop(0, '#eab38c');
  thumbGrad.addColorStop(0.6, '#cf916a');
  thumbGrad.addColorStop(1, '#a96b48');
  ctx.fillStyle = thumbGrad;
  ctx.beginPath();
  ctx.moveTo(28, 28);
  ctx.bezierCurveTo(10, 26, -3, 14, -1, 4);
  ctx.bezierCurveTo(1, -2, 10, 0, 18, 6);
  ctx.bezierCurveTo(28, 12, 36, 18, 42, 26);
  ctx.closePath();
  ctx.fill();

  // Thumbnail highlight
  ctx.fillStyle = 'rgba(255, 226, 210, 0.68)';
  ctx.beginPath();
  ctx.ellipse(3, 5, 4.2, 2.5, 0.45, 0, Math.PI * 2);
  ctx.fill();

  // Subtle knuckle crease on thumb
  ctx.strokeStyle = 'rgba(130, 74, 48, 0.35)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(14, 12, 5, 0.2, 1.3);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

export function GatudiSquishStage({ squishTrigger, onSquish, onAnimationDone }) {
  const canvasRef = useRef(null);
  const baseImageDataRef = useRef(null);
  const offscreenDataRef = useRef(null);
  const animFrameRef = useRef(null);
  const isAnimatingRef = useRef(false);

  // Load & pre-render cropped portrait ImageData once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.src = '/images/gatudi-portrait.jpg';
    img.onload = () => {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      ctx.drawImage(
        img,
        CROP.sx,
        CROP.sy,
        CROP.sw,
        CROP.sh,
        0,
        0,
        CANVAS_SIZE,
        CANVAS_SIZE
      );
      baseImageDataRef.current = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      offscreenDataRef.current = ctx.createImageData(CANVAS_SIZE, CANVAS_SIZE);
    };
  }, []);

  // Run elastic two-hand cheek-squish animation ONLY when squishTrigger increments (> 0)
  useEffect(() => {
    if (squishTrigger <= 0) return;
    const canvas = canvasRef.current;
    const base = baseImageDataRef.current;
    const out = offscreenDataRef.current;
    if (!canvas || !base || !out) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    const DURATION_MS = 1450;
    const startTime = performance.now();
    isAnimatingRef.current = true;

    const radius = CANVAS_SIZE * 0.175;
    const cxL0 = LEFT_CHEEK.x * CANVAS_SIZE;
    const cyL0 = LEFT_CHEEK.y * CANVAS_SIZE;
    const cxR0 = RIGHT_CHEEK.x * CANVAS_SIZE;
    const cyR0 = RIGHT_CHEEK.y * CANVAS_SIZE;

    const src = base.data;
    const dst = out.data;

    const renderFrame = (now) => {
      const elapsed = now - startTime;
      const t = clamp(elapsed / DURATION_MS, 0, 1);

      // Phase timings:
      // 0.00 -> 0.22: hands approach cheeks
      // 0.22 -> 0.80: fingers pinch shut & pull/jiggle cheeks playfully
      // 0.80 -> 1.00: release & hands exit, cheeks bounce back
      let handAlpha = 0;
      let approach = 0; // 0 = far outside, 1 = on cheek
      let grip = 0; // 0 = open, 1 = pinched
      let pull = 0; // outward/squish strength

      if (t < 0.22) {
        const p = easeOutCubic(t / 0.22);
        handAlpha = clamp(p * 1.4, 0, 1);
        approach = p;
        grip = clamp((t - 0.14) / 0.08, 0, 1) * 0.5;
        pull = grip * 0.25;
      } else if (t < 0.80) {
        const p = (t - 0.22) / 0.58;
        handAlpha = 1;
        approach = 1;
        grip = 0.5 + 0.5 * easeOutCubic(clamp(p * 3.5, 0, 1));
        // Double playful cheek-pull & bounce motion
        const bounce = Math.sin(p * Math.PI * 3.0);
        pull = 0.65 + 0.35 * bounce;
      } else {
        const p = easeInOutQuad((t - 0.80) / 0.20);
        handAlpha = 1 - p;
        approach = 1 - p;
        grip = (1 - p) * 0.7;
        // Damped spring release on cheeks
        pull = (1 - p) * 0.3 * Math.cos(p * Math.PI * 2.5);
      }

      // Outward + slight vertical wiggle displacement of pinched cheek skin
      const pullOut = pull * 13;
      const pullVert = Math.sin(t * Math.PI * 5) * (grip * 3.5);
      const pinchStrength = grip * 0.42;

      // Copy unmodified pixels first
      dst.set(src);

      // Warp localized cheek regions via inverse mapping
      const warpCheek = (cx, cy, dirSign) => {
        const minX = Math.max(0, Math.floor(cx - radius));
        const maxX = Math.min(CANVAS_SIZE - 1, Math.ceil(cx + radius));
        const minY = Math.max(0, Math.floor(cy - radius));
        const maxY = Math.min(CANVAS_SIZE - 1, Math.ceil(cy + radius));

        const dxPull = dirSign * pullOut;
        const dyPull = pullVert;

        for (let y = minY; y <= maxY; y++) {
          const dy = y - cy;
          for (let x = minX; x <= maxX; x++) {
            const dx = x - cx;
            const dist = Math.hypot(dx, dy);
            if (dist >= radius) continue;

            const norm = 1 - dist / radius;
            const w = norm * norm; // smooth Gaussian-like falloff

            // Inverse sample point: pull skin toward fingers & pinch vertically
            let sx = x - dxPull * w + dx * (0.18 * pinchStrength * w);
            let sy = y - dyPull * w + dy * (0.32 * pinchStrength * w);

            sx = clamp(sx, 0, CANVAS_SIZE - 1.001);
            sy = clamp(sy, 0, CANVAS_SIZE - 1.001);

            const x0 = Math.floor(sx);
            const y0 = Math.floor(sy);
            const fx = sx - x0;
            const fy = sy - y0;

            const i00 = (y0 * CANVAS_SIZE + x0) * 4;
            const i10 = i00 + 4;
            const i01 = i00 + CANVAS_SIZE * 4;
            const i11 = i01 + 4;

            const di = (y * CANVAS_SIZE + x) * 4;

            for (let c = 0; c < 3; c++) {
              const top = src[i00 + c] * (1 - fx) + src[i10 + c] * fx;
              const bot = src[i01 + c] * (1 - fx) + src[i11 + c] * fx;
              let val = top * (1 - fy) + bot * fy;

              // Subtle warm rosy cheek blush when squished
              if (c === 0) val = clamp(val + 18 * grip * w, 0, 255);
              if (c === 1) val = clamp(val - 4 * grip * w, 0, 255);
              if (c === 2) val = clamp(val + 2 * grip * w, 0, 255);

              dst[di + c] = val;
            }
          }
        }
      };

      if (Math.abs(pull) > 0.005 || grip > 0.01) {
        warpCheek(cxL0, cyL0, -1);
        warpCheek(cxR0, cyR0, 1);
      }

      ctx.putImageData(out, 0, 0);

      // Compute hand tip coordinates (gliding diagonally from lower-left & lower-right corners)
      const leftTipX =
        cxL0 - 115 * (1 - approach) - pullOut * 0.85;
      const leftTipY =
        cyL0 + 95 * (1 - approach) + pullVert * 0.7;

      const rightTipX =
        cxR0 + 115 * (1 - approach) + pullOut * 0.85;
      const rightTipY =
        cyR0 + 95 * (1 - approach) + pullVert * 0.7;

      // Mirror right hand? Base hand faces LEFT (from right -> left), so:
      // Right cheek gets unmirrored hand (entering from right, pinching left onto right cheek),
      // Left cheek gets horizontally mirrored hand (entering from left, pinching right onto left cheek)!
      drawPinchHand(ctx, rightTipX, rightTipY, false, handAlpha, grip);
      drawPinchHand(ctx, leftTipX, leftTipY, true, handAlpha, grip);

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(renderFrame);
      } else {
        ctx.putImageData(base, 0, 0);
        isAnimatingRef.current = false;
        onAnimationDone?.();
      }
    };

    animFrameRef.current = requestAnimationFrame(renderFrame);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [squishTrigger, onAnimationDone]);

  return (
    <div
      onClick={onSquish}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSquish?.();
        }
      }}
      aria-label="Tap to squish Gatudi cheeks"
      className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-pink-300/50 bg-black/80 shadow-[0_14px_40px_rgba(255,92,119,0.32)] cursor-pointer select-none group"
    >
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="w-full h-full block transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}
