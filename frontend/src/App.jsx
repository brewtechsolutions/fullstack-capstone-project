import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage.js';
import RegisterPage from './pages/RegisterPage.js';
import LoginPage from './pages/LoginPage.js';
import GiftsPage from './pages/GiftsPage.js';
import './index.css';

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <Link className="brand" to="/">
          The Gift Shop
        </Link>
        <nav className="site-nav">
          <Link to="/gifts">Gifts</Link>
          <Link to="/login">Log in</Link>
          <Link className="button button-small" to="/register">
            Get Started
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/gifts" element={<GiftsPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>

      <footer className="site-footer">
        <p>Full Stack Capstone - IBM Programming with JavaScript - built by Wesley Lim.</p>
      </footer>
    </div>
  );
}
