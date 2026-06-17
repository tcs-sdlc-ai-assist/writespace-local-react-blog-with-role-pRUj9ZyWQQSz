import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsers, saveUsers } from '../utils/storage';
import { getSession, setSession } from '../utils/auth';

/**
 * RegisterPage — account creation form for WriteSpace.
 * Validates inputs, checks username uniqueness, persists the new user
 * to localStorage, creates a session, and redirects to /blogs.
 */
function RegisterPage() {
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /* Redirect if already logged in */
  useEffect(() => {
    const session = getSession();
    if (session) {
      navigate('/blogs', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    /* 1. All fields required */
    if (!displayName.trim() || !username.trim() || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    /* 2. Display name 2-32 chars */
    if (displayName.trim().length < 2 || displayName.trim().length > 32) {
      setError('Display name must be between 2 and 32 characters');
      return;
    }

    /* 3. Username 3-20 alphanumeric */
    if (!/^[a-zA-Z0-9]{3,20}$/.test(username.trim())) {
      setError('Username must be 3-20 alphanumeric characters');
      return;
    }

    /* 4. Username uniqueness + cannot be 'admin' */
    const trimmedUsername = username.trim().toLowerCase();
    if (trimmedUsername === 'admin') {
      setError('Username is not available');
      return;
    }

    const users = getUsers();
    const taken = users.some(
      (u) => u.username.toLowerCase() === trimmedUsername,
    );
    if (taken) {
      setError('Username is already taken');
      return;
    }

    /* 5. Password 6-32 chars, no spaces */
    if (password.length < 6 || password.length > 32) {
      setError('Password must be between 6 and 32 characters');
      return;
    }
    if (/\s/.test(password)) {
      setError('Password must not contain spaces');
      return;
    }

    /* 6. Passwords must match */
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    /* --- Success --- */
    const id = crypto.randomUUID();
    const newUser = {
      id,
      displayName: displayName.trim(),
      username: username.trim(),
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    setSession({ userId: id, displayName: displayName.trim(), role: 'user' });
    navigate('/blogs');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-600 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-900">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Display Name */}
          <div>
            <label
              htmlFor="displayName"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Display Name
            </label>
            <input
              id="displayName"
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="Enter your display name"
            />
          </div>

          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="Enter your username"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="Enter your password"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="Confirm your password"
            />
          </div>

          {/* Error message */}
          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-violet-600 py-3 text-white font-semibold transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            Create Account
          </button>
        </form>

        {/* Login link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-violet-600 hover:text-violet-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
