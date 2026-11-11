import React, { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 88;
const DURATION = 1450;
const frameUrl = (frame) => `/memoji/memoji_${String(frame).padStart(5, '0')}.png`;

// Keep one shared cache, including during React StrictMode's development checks.
let framesPromise;
function preloadFrames() {
  if (!framesPromise) {
    framesPromise = Promise.all(Array.from({ length: FRAME_COUNT }, async (_, index) => {
      const image = new Image();
      image.src = frameUrl(index);
      await image.decode();
      return image;
    }));
  }
  return framesPromise;
}

// Companion tutorial: https://www.youtube.com/watch?v=UmQOOh8hU-g
// Canvas plays the PNGs; CSS moves and scales the whole Memoji between pages.
export default function Memoji({ isWild }) {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrame = useRef(isWild ? FRAME_COUNT - 1 : 0);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;
    preloadFrames().then((images) => {
      if (cancelled) return;
      imagesRef.current = images;
      setReady(true);
    }).catch(() => {
      // The ordinary image remains visible if a frame cannot load.
      if (!cancelled) setReady(false);
    });
    return () => { cancelled = true; };
  }, [reducedMotion]);

  useEffect(() => {
    const target = isWild ? FRAME_COUNT - 1 : 0;
    if (!ready || reducedMotion) {
      currentFrame.current = target;
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    const startFrame = currentFrame.current;
    const startTime = performance.now();
    let animationId;

    function draw(frame) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(imagesRef.current[frame], 0, 0, canvas.width, canvas.height);
      currentFrame.current = frame;
      canvas.dataset.frame = String(frame);
    }

    function animate(now) {
      const progress = Math.min((now - startTime) / DURATION, 1);
      draw(Math.round(startFrame + (target - startFrame) * progress));
      if (progress < 1) animationId = requestAnimationFrame(animate);
    }

    draw(startFrame);
    if (startFrame !== target) animationId = requestAnimationFrame(animate);
    // Cancel the previous run when navigating quickly or unmounting.
    return () => cancelAnimationFrame(animationId);
  }, [isWild, ready, reducedMotion]);

  const showCanvas = ready && !reducedMotion;
  return (
    <div
      className={`memoji${isWild ? ' memoji--bottom' : ''}`}
      style={{ '--transition-duration': `${DURATION}ms` }}
      aria-hidden="true"
    >
      <img src={frameUrl(isWild ? FRAME_COUNT - 1 : 0)} alt="" hidden={showCanvas} />
      <canvas ref={canvasRef} width="600" height="467" hidden={!showCanvas} />
    </div>
  );
}
