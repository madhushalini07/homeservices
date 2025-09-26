import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import PublicHeader from './components/PublicHeader';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AuthLanding from './pages/AuthLanding';
import About from './pages/About';
import Profile from './pages/Profile';
import { useAuthed } from './lib/auth';

function App() {
  const authed = useAuthed();
  return (
    <div className="min-h-screen flex flex-col">
      {authed ? <Navbar /> : <PublicHeader />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<AuthLanding />} />
          <Route path="/home" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
