import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <div className="site-shell">
      <Routes>
        <Route path="/" element={<ProfilePage />} />
        <Route path="/wild-vision" element={<main><h1>Wild Vision</h1><Link to="/">Back to profile</Link></main>} />
      </Routes>
    </div>
  );
}
