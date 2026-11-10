import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<main><h1>Michael Aslanidis</h1><Link to="/wild-vision">Generate Extra Revenue</Link></main>} />
      <Route path="/wild-vision" element={<main><h1>Wild Vision</h1><Link to="/">Back to profile</Link></main>} />
    </Routes>
  );
}
