import React from 'react';
import { Link } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Guest / public navigation bar for WriteSpace.
 * Shows login/register CTAs when unauthenticated and an avatar chip +
 * dashboard link when a session exists.
 */
function PublicNavbar() {
  const session = getSession();
  const isLoggedIn = session !== null;

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-4 shadow-sm">
      {/* ---- Left: Logo ---- */}
      <Link to="/" className="text-xl font-bold text-gray-900 hover:text-violet-600 transition-colors">
        WriteSpace
      </Link>

      {/* ---- Right: Auth-dependent actions ---- */}
      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <>
            {/* Avatar chip */}
            <div className="flex items-center gap-2">
              {getAvatar(session.role)}
              <span className="text-sm font-medium text-gray-700">
                {session.displayName}
              </span>
            </div>

            {/* Dashboard link */}
            <Link
              to="/blogs"
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              Go to Dashboard
            </Link>
          </>
        ) : (
          <>
            {/* Login – outline style */}
            <Link
              to="/login"
              className="rounded-lg border border-violet-600 px-4 py-2 text-sm font-semibold text-violet-600 transition-colors hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              Login
            </Link>

            {/* Get Started – solid violet/indigo */}
            <Link
              to="/register"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default PublicNavbar;
