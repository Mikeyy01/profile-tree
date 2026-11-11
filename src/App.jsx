import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ProfilePage from './pages/ProfilePage';
import WildVisionPage from './pages/WildVisionPage';
import Memoji from './components/Memoji';

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pathname === '/wild-vision'
      ? 'Wild Vision | Michael Aslanidis'
      : 'Michael Aslanidis | Web Designer & Video Editor';
    window.scrollTo(0, 0);
    document.querySelector('h1')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="site-shell">
      <Memoji isWild={pathname === '/wild-vision'} />
      <Routes>
        <Route path="/" element={<ProfilePage />} />
        <Route path="/wild-vision" element={<WildVisionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
