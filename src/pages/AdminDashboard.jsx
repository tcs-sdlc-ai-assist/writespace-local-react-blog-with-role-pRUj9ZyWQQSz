import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosts, savePosts, getUsers } from '../utils/storage';
import { getSession } from '../utils/auth';
import StatCard from '../components/StatCard';

/**
 * Inline SVG pencil icon (24×24, stroke-based).
 * @returns {JSX.Element}
 */
function PencilIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
  );
}

/**
 * Inline SVG trash icon (24×24, stroke-based).
 * @returns {JSX.Element}
 */
function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

/**
 * Formats a date value for display.
 * @param {string|number|Date} dateValue - Raw date value.
 * @returns {string} Locale-formatted date string, or '—' on invalid input.
 */
function formatDate(dateValue) {
  try {
    const d = new Date(dateValue);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '—';
  }
}

/**
 * AdminDashboard — admin overview page at /admin.
 * Displays stat cards, quick actions, and a recent posts table with
 * edit/delete capabilities.
 */
function AdminDashboard() {
  const navigate = useNavigate();
  const session = getSession();

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setPosts(getPosts());
      setUsers(getUsers());
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Sorts posts by createdAt descending and returns the most recent 5.
   * @returns {Array} The 5 most recent posts.
   */
  function getRecentPosts() {
    return [...posts]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }

  /**
   * Handles post deletion after user confirmation.
   * @param {string} postId - The id of the post to delete.
   * @param {string} postTitle - The title of the post (for the confirm dialog).
   */
  function handleDelete(postId, postTitle) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${postTitle || 'Untitled'}"?`
    );
    if (!confirmed) return;

    const updated = posts.filter((p) => p.id !== postId);
    savePosts(updated);
    setPosts(updated);
  }

  /* Stat card data */
  const totalPosts = posts.length;
  const totalUsers = users.length + 1; /* +1 for the hard-coded admin */
  const adminCount = 1;
  const regularUsers = users.length;

  const recentPosts = getRecentPosts();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-32 rounded-xl bg-gray-200" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-gray-200" />
            ))}
          </div>
          <div className="h-64 rounded-xl bg-gray-200" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <div
          className="rounded-xl bg-red-50 p-8"
          role="alert"
          aria-live="assertive"
        >
          <p className="text-lg font-semibold text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-red-600 px-6 py-2 text-white font-semibold shadow transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Gradient Banner Header */}
      <section className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl p-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-violet-100">
          Welcome back, {session ? session.displayName || 'Admin' : 'Admin'}!
        </p>
      </section>

      {/* Stat Cards */}
      <section aria-label="Dashboard statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Posts"
            value={totalPosts}
            icon="📝"
            color="violet"
          />
          <StatCard
            title="Total Users"
            value={totalUsers}
            icon="👥"
            color="indigo"
          />
          <StatCard
            title="Admins"
            value={adminCount}
            icon="👑"
            color="amber"
          />
          <StatCard
            title="Regular Users"
            value={regularUsers}
            icon="📖"
            color="emerald"
          />
        </div>
      </section>

      {/* Quick Actions */}
      <section aria-label="Quick actions">
        <div className="flex flex-wrap gap-4">
          <Link
            to="/write"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-white font-semibold shadow transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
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
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Write New Post
          </Link>
          <Link
            to="/users"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold shadow transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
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
            Manage Users
          </Link>
        </div>
      </section>

      {/* Recent Posts */}
      <section aria-label="Recent posts">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Posts</h2>

        {recentPosts.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center shadow">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="mx-auto h-12 w-12 text-gray-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <p className="mt-4 text-gray-500 font-medium">No posts yet</p>
            <Link
              to="/write"
              className="mt-4 inline-block rounded-lg bg-violet-600 px-6 py-2 text-white font-semibold shadow transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              Create your first post
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th
                    scope="col"
                    className="px-6 py-3 text-sm font-semibold text-gray-600"
                  >
                    Title
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-sm font-semibold text-gray-600"
                  >
                    Author
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-sm font-semibold text-gray-600"
                  >
                    Date
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-sm font-semibold text-gray-600 text-right"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="border-b border-gray-100 transition-colors hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <p className="truncate max-w-xs text-sm font-medium text-gray-900">
                        {post.title || 'Untitled'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">
                        {post.authorName || 'Unknown'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <time
                        className="text-sm text-gray-500"
                        dateTime={post.createdAt}
                      >
                        {formatDate(post.createdAt)}
                      </time>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/edit/${post.id}`}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-violet-600 transition-colors hover:bg-violet-50 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2"
                          aria-label={`Edit post: ${post.title || 'Untitled'}`}
                        >
                          <PencilIcon />
                          <span className="hidden sm:inline">Edit</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id, post.title)}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                          aria-label={`Delete post: ${post.title || 'Untitled'}`}
                        >
                          <TrashIcon />
                          <span className="hidden sm:inline">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminDashboard;
