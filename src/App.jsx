import React, { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ProfilePage from './pages/ProfilePage';
import WildVisionPage from './pages/WildVisionPage';
import Memoji from './components/Memoji';

gsap.registerPlugin(useGSAP);

function getMotionPreferences() {
  return {
    smallScreen: window.matchMedia('(max-width: 600px)').matches,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
}

export default function App() {
  const location = useLocation();
  // Keep the outgoing page mounted until its fade has finished.
  const [displayLocation, setDisplayLocation] = useState(location);
  const [preferences, setPreferences] = useState(getMotionPreferences);
  const shellRef = useRef(null);
  const contentRef = useRef(null);
  const memojiRef = useRef(null);
  const bottomRestRef = useRef(null);
  const timelineRef = useRef(null);
  const previousPath = useRef(location.pathname);
  const latestPath = useRef(location.pathname);
  latestPath.current = location.pathname;
  const isWild = location.pathname === '/wild-vision';

  // CSS sizes this resting area to the phone's available height.
  function getRestingPose(wild) {
    const avatar = memojiRef.current.element;
    const bottomRest = bottomRestRef.current;
    return {
      y: wild ? bottomRest.offsetTop - avatar.offsetTop : 0,
      scale: wild ? bottomRest.offsetWidth / avatar.offsetWidth : 1,
    };
  }

  useEffect(() => {
    const queries = [
      window.matchMedia('(max-width: 600px)'),
      window.matchMedia('(prefers-reduced-motion: reduce)'),
    ];
    const update = () => setPreferences(getMotionPreferences());
    queries.forEach((query) => query.addEventListener('change', update));
    return () => queries.forEach((query) => query.removeEventListener('change', update));
  }, []);

  useGSAP(() => {
    const shell = shellRef.current;
    const content = contentRef.current;
    const memoji = memojiRef.current;
    const avatar = memoji.element;
    const destinationY = () => getRestingPose(isWild).y;
    const destinationScale = () => getRestingPose(isWild).scale;
    const finalFilter = `grayscale(${isWild ? 0 : 1}) blur(0px)`;
    const targetFrame = isWild ? 87 : 0;
    const changedPage = previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    // Killing preserves the current pose if browser Back interrupts a transition.
    timelineRef.current?.kill();

    function finish() {
      gsap.set(avatar, { ...getRestingPose(isWild), rotation: 0, filter: finalFilter, autoAlpha: 1 });
      content.inert = false;
      shell.dataset.transition = 'idle';
      content.querySelector('h1')?.focus({ preventScroll: true });
    }

    if (!changedPage || preferences.reducedMotion) {
      setDisplayLocation(location);
      gsap.set(content, { autoAlpha: 1, y: 0 });
      gsap.set(avatar, { xPercent: -50, x: 0 });
      memoji.drawFrame(targetFrame);
      finish();
      return;
    }

    content.inert = true;
    shell.dataset.transition = 'exiting';
    // Restrict blur to the small avatar surface; use less on phones.
    const blur = preferences.smallScreen ? 2.5 : 4;
    const playhead = { frame: memoji.frame };
    const timeline = gsap.timeline({ onComplete: finish });
    timelineRef.current = timeline;

    // 1. Fade the old page while the head dips, then swings offscreen.
    timeline.to(content, { autoAlpha: 0, y: -10, duration: 0.2 }, 0);
    timeline.to(avatar, { y: '+=12', rotation: isWild ? 4 : -4, duration: 0.1 }, 0);
    timeline.to(avatar, {
      y: isWild ? -320 : shell.offsetHeight + 100,
      rotation: isWild ? -14 : 14,
      scale: isWild ? 0.9 : 1.75,
      filter: `grayscale(${isWild ? 1 : 0}) blur(${blur}px)`,
      duration: 0.36,
      ease: 'power2.in',
    }, 0.1);

    // 2. Swap pages while hidden, then re-enter from the opposite screen edge.
    timeline.set(avatar, { autoAlpha: 0 }, 0.46);
    timeline.call(() => {
      setDisplayLocation(location);
      shell.dataset.transition = 'entering';
    }, [], 0.47);
    timeline.set(avatar, {
      y: () => isWild ? shell.offsetHeight + 80 : -300,
      scale: destinationScale,
      rotation: isWild ? 10 : -10,
      filter: `grayscale(${isWild ? 0 : 1}) blur(${blur}px)`,
      autoAlpha: 1,
    }, 0.62);
    timeline.to(avatar, {
      y: destinationY,
      rotation: 0,
      duration: 0.78,
      ease: 'back.out(1.35)',
    }, 0.62);
    timeline.to(avatar, { filter: finalFilter, duration: 0.45, ease: 'power1.out' }, 0.62);

    // One timeline keeps PNG playback, movement and the page reveal together.
    timeline.to(playhead, {
      frame: targetFrame,
      duration: 1.4,
      ease: 'none',
      onUpdate: () => memoji.drawFrame(playhead.frame),
    }, 0);
    timeline.fromTo(content, { autoAlpha: 0, y: 14 }, {
      autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out', immediateRender: false,
    }, 1.13);
  }, {
    scope: shellRef,
    dependencies: [location.pathname, preferences.smallScreen, preferences.reducedMotion],
  });

  // Keep the bottom resting position correct after resizing or rotating a phone.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (timelineRef.current?.isActive()) return;
      gsap.set(memojiRef.current.element, getRestingPose(latestPath.current === '/wild-vision'));
    });
    observer.observe(shellRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.title = displayLocation.pathname === '/wild-vision'
      ? 'Wild Vision | Michael Aslanidis'
      : 'Michael Aslanidis | Web Designer & Video Editor';
    if (shellRef.current.dataset.transition === 'idle') {
      contentRef.current.querySelector('h1')?.focus({ preventScroll: true });
    }
  }, [displayLocation.pathname]);

  return (
    <div ref={shellRef} className="site-shell">
      <div ref={bottomRestRef} className="memoji-bottom-rest" aria-hidden="true" />
      <Memoji ref={memojiRef} isWild={isWild} />
      <div ref={contentRef} className="page-content">
        <Routes location={displayLocation}>
          <Route path="/" element={<ProfilePage />} />
          <Route path="/wild-vision" element={<WildVisionPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
