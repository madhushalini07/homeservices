import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="border-b bg-white sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary">ProTasker</Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`
            }
            end
          >
            Auth
          </NavLink>
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `hover:text-primary ${isActive ? 'text-primary' : 'text-gray-700'}`
            }
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `rounded-md bg-primary px-3 py-1.5 text-white hover:bg-primary-dark ${isActive ? '' : ''}`
            }
          >
            Sign up
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
