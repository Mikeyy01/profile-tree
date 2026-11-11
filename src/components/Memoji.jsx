import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const FRAME_COUNT = 88;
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
// App's GSAP timeline moves the Memoji and tells this canvas which frame to draw.
const Memoji = forwardRef(function Memoji({ isWild }, ref) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrame = useRef(isWild ? FRAME_COUNT - 1 : 0);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  function drawFrame(frame) {
    const index = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(frame)));
    currentFrame.current = index;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.dataset.frame = String(index);
    const image = imagesRef.current[index];
    const context = canvas.getContext('2d');
    if (!image || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  }

  // Expose just what the parent timeline needs, without re-rendering every frame.
  useImperativeHandle(ref, () => ({
    get element() { return containerRef.current; },
    get frame() { return currentFrame.current; },
    drawFrame,
  }), []);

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
      drawFrame(currentFrame.current);
      setReady(Boolean(canvasRef.current?.getContext('2d')));
    }).catch(() => {
      // The ordinary image remains visible if a frame cannot load.
      if (!cancelled) setReady(false);
    });
    return () => { cancelled = true; };
  }, [reducedMotion]);

  const showCanvas = ready && !reducedMotion;
  return (
    <div ref={containerRef} className="memoji" aria-hidden="true">
      <img src={frameUrl(isWild ? FRAME_COUNT - 1 : 0)} alt="" hidden={showCanvas} />
      <canvas ref={canvasRef} width="600" height="467" hidden={!showCanvas} />
    </div>
  );
});

export default Memoji;
