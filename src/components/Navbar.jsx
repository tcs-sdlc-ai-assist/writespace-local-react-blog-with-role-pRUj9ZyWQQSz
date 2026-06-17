import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getSession, clearSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Authenticated navigation bar for WriteSpace.
 * Displays logo, nav links (with admin-only items), avatar chip with
 * logout dropdown, and a responsive hamburger menu for mobile.
 */
function Navbar() {
  const session = getSession();
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const isAdmin = session && session.role === 'admin';

  /** Close the avatar dropdown when clicking outside */
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /** Handle logout: clear session and redirect to landing page */
  function handleLogout() {
    clearSession();
    setShowDropdown(false);
    setIsOpen(false);
    navigate('/');
  }

  /**
   * Returns Tailwind classes for a nav link, highlighting the active route.
   * @param {string} to - The route path to compare against.
   * @returns {string} Tailwind class string.
   */
  function linkClasses(to) {
    const isActive = location.pathname === to;
    return `text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 rounded-md px-3 py-2 ${
      isActive
        ? 'text-violet-600 bg-violet-50'
        : 'text-gray-700 hover:text-violet-600 hover:bg-gray-50'
    }`;
  }

  /** Shared navigation link items */
  const navLinks = (
    <>
      <Link
        to="/blogs"
        className={linkClasses('/blogs')}
        aria-current={location.pathname === '/blogs' ? 'page' : undefined}
        onClick={() => setIsOpen(false)}
      >
        Blogs
      </Link>
      <Link
        to="/write"
        className={linkClasses('/write')}
        aria-current={location.pathname === '/write' ? 'page' : undefined}
        onClick={() => setIsOpen(false)}
      >
        Write
      </Link>
      {isAdmin && (
        <>
          <Link
            to="/admin"
            className={linkClasses('/admin')}
            aria-current={location.pathname === '/admin' ? 'page' : undefined}
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/users"
            className={linkClasses('/users')}
            aria-current={location.pathname === '/users' ? 'page' : undefined}
            onClick={() => setIsOpen(false)}
          >
            Users
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* ---- Left: Logo ---- */}
        <Link
          to="/blogs"
          className="text-xl font-bold text-gray-900 transition-colors hover:text-violet-600"
        >
          WriteSpace
        </Link>

        {/* ---- Center: Desktop nav links ---- */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks}
        </div>

        {/* ---- Right: Avatar chip + dropdown (desktop) ---- */}
        <div className="hidden items-center gap-3 md:flex">
          {session && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                className="flex items-center gap-2 rounded-full px-2 py-1 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                onClick={() => setShowDropdown((prev) => !prev)}
                aria-haspopup="true"
                aria-expanded={showDropdown}
              >
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-700">
                  {session.displayName}
                </span>
                {/* Chevron down icon */}
                <svg
                  className="h-4 w-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-40 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-violet-500"
                    onClick={handleLogout}
                  >
                    {/* Logout icon */}
                    <svg
                      className="h-4 w-4 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1"
                      />
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ---- Hamburger toggle (mobile) ---- */}
        <button
          type="button"
          className="rounded-md p-2 text-gray-700 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            /* Close (X) icon */
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            /* Hamburger icon */
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ---- Mobile menu ---- */}
      {isOpen && (
        <div className="border-t border-gray-200 px-6 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks}
          </div>

          {/* Mobile avatar + logout */}
          {session && (
            <div className="mt-4 border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2 pb-3">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-700">
                  {session.displayName}
                </span>
              </div>
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                onClick={handleLogout}
              >
                {/* Logout icon */}
                <svg
                  className="h-4 w-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1"
                  />
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
