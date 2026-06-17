import { useState, useEffect } from 'react';
import { getUsers, saveUsers } from '../utils/storage';
import { getSession } from '../utils/auth';
import { getAvatar } from '../components/Avatar';
import UserRow from '../components/UserRow';

/**
 * Hard-coded admin row displayed in the user list.
 * @type {object}
 */
const ADMIN_ROW = {
  id: 'admin',
  displayName: 'Admin',
  username: 'admin',
  role: 'admin',
  createdAt: 'N/A',
};

/**
 * Inline SVG user-plus icon (24×24, stroke-based).
 * @returns {JSX.Element}
 */
function UserPlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="4" />
      <line x1="20" y1="8" x2="20" y2="14" />
      <line x1="23" y1="11" x2="17" y2="11" />
    </svg>
  );
}

/**
 * Inline SVG users icon (24×24, stroke-based).
 * @returns {JSX.Element}
 */
function UsersIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

/**
 * UserManagement — admin page for creating and managing users.
 * Accessible at the '/users' route. Provides a create-user form and a
 * full user list with delete capability.
 */
function UserManagement() {
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [users, setUsers] = useState([]);

  const session = getSession();

  /** Load users from localStorage. */
  const loadUsers = () => {
    setUsers(getUsers());
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /** Clear the create-user form fields. */
  const resetForm = () => {
    setDisplayName('');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setRole('user');
  };

  /**
   * Validate and create a new user.
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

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

    const currentUsers = getUsers();
    const taken = currentUsers.some(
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
      role,
      createdAt: new Date().toISOString(),
    };

    currentUsers.push(newUser);
    saveUsers(currentUsers);
    resetForm();
    setSuccess(`User "${newUser.displayName}" created successfully`);
    loadUsers();
  };

  /**
   * Delete a user after confirmation.
   * @param {string} userId - The id of the user to delete.
   */
  const handleDelete = (userId) => {
    const userToDelete = users.find((u) => u.id === userId);
    const label = userToDelete
      ? userToDelete.displayName || userToDelete.username
      : 'this user';

    if (!window.confirm(`Are you sure you want to delete ${label}?`)) {
      return;
    }

    const updated = users.filter((u) => u.id !== userId);
    saveUsers(updated);
    loadUsers();
  };

  /* Build the combined list: stored users + hard-coded admin row */
  const allUsers = [ADMIN_ROW, ...users];
  const currentUserId = session ? session.userId : '';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* ── Create User Form ── */}
      <section className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <UserPlusIcon />
          <h2 className="text-xl font-bold text-gray-900">Create New User</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Display Name */}
            <div>
              <label
                htmlFor="create-displayName"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Display Name
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="create-displayName"
                type="text"
                required
                aria-required="true"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="2-32 characters"
              />
            </div>

            {/* Username */}
            <div>
              <label
                htmlFor="create-username"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Username
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="create-username"
                type="text"
                required
                aria-required="true"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="3-20 alphanumeric"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="create-password"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Password
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="create-password"
                type="password"
                required
                aria-required="true"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="6-32 characters, no spaces"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="create-confirmPassword"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Confirm Password
                <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input
                id="create-confirmPassword"
                type="password"
                required
                aria-required="true"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="Re-enter password"
              />
            </div>
          </div>

          {/* Role */}
          <div className="max-w-xs">
            <label
              htmlFor="create-role"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Role
            </label>
            <select
              id="create-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Error message */}
          {error && (
            <p
              className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600"
              role="alert"
              aria-live="assertive"
            >
              {error}
            </p>
          )}

          {/* Success message */}
          {success && (
            <p
              className="rounded-lg bg-green-50 px-4 py-2.5 text-sm text-green-700"
              role="status"
              aria-live="polite"
            >
              {success}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-white font-semibold transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            <UserPlusIcon />
            Create User
          </button>
        </form>
      </section>

      {/* ── User List ── */}
      <section className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center gap-2 mb-6">
          <UsersIcon />
          <h2 className="text-xl font-bold text-gray-900">
            All Users
            <span className="ml-2 inline-flex items-center justify-center rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
              {allUsers.length}
            </span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-gray-200">
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Avatar
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Name
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Username
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Role
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Created
                </th>
                <th scope="col" className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {allUsers.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  currentUserId={currentUserId}
                  onDelete={handleDelete}
                />
              ))}
            </tbody>
          </table>
        </div>

        {allUsers.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">
            No users found.
          </p>
        )}
      </section>
    </div>
  );
}

export default UserManagement;
