import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthed, setAuthed } from '../lib/auth';

const Navbar: React.FC = () => {
  const authed = useAuthed();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const logout = () => {
    setAuthed(false);
    navigate('/');
  };

  return (
    <header className="border-b bg-white sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/home" className="text-xl font-bold text-primary">ProTasker</Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink to="/home" className={({ isActive }) => `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`}>Home</NavLink>
          <NavLink to="/services" className={({ isActive }) => `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`}>Services</NavLink>
          <NavLink to="/about" className={({ isActive }) => `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`}>About</NavLink>
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setOpen((s) => !s)} className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 hover:bg-gray-50">
              <span>Profile</span>
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.167l3.71-3.937a.75.75 0 011.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg>
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-48 rounded-md border bg-white shadow-md">
                <Link to="/profile" className="block px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setOpen(false)}>My profile</Link>
                <Link to="/notifications" className="block px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setOpen(false)}>Notifications</Link>
                <Link to="/help" className="block px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setOpen(false)}>Help</Link>
                <Link to="/settings" className="block px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setOpen(false)}>Settings</Link>
                <button onClick={logout} className="w-full text-left block px-3 py-2 text-sm hover:bg-gray-50">Logout</button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
