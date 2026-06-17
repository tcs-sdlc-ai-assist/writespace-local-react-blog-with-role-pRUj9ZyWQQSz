import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../utils/storage';

/**
 * Feature card data for the features section.
 */
const FEATURES = [
  {
    icon: '✍️',
    title: 'Easy Writing',
    description: 'Create and publish blog posts with a simple, intuitive editor.',
  },
  {
    icon: '🔐',
    title: 'Role-Based Access',
    description: 'Admin and user roles with secure access controls.',
  },
  {
    icon: '💾',
    title: 'Local Storage',
    description: 'All your data stays in your browser. No server needed.',
  },
];

/**
 * Landing page for WriteSpace.
 * Displays a hero section, features grid, latest posts preview, and footer.
 */
function LandingPage() {
  const [latestPosts, setLatestPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const sorted = [...allPosts].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setLatestPosts(sorted.slice(0, 3));
    } catch (err) {
      setError('Failed to load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-violet-600 to-indigo-600 min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl font-bold text-white mb-4">WriteSpace</h1>
          <p className="text-xl text-white/90 mb-8">
            Your space to write, share, and discover stories.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="inline-block rounded-lg bg-white px-8 py-3 text-violet-600 font-semibold shadow-md transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-violet-600"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="inline-block rounded-lg border-2 border-white px-8 py-3 text-white font-semibold transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-violet-600"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl shadow p-6 text-center transition hover:shadow-lg"
              >
                <span
                  className="text-5xl block mb-4"
                  role="img"
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Latest Posts
          </h2>

          {loading && (
            <p className="text-center text-gray-500">Loading posts…</p>
          )}

          {error && (
            <p className="text-center text-red-600" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && latestPosts.length === 0 && (
            <p className="text-center text-gray-500 text-lg">
              No posts yet. Be the first to write!
            </p>
          )}

          {!loading && !error && latestPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="block bg-white rounded-xl shadow p-6 transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {post.content
                      ? post.content.length > 100
                        ? `${post.content.slice(0, 100)}…`
                        : post.content
                      : ''}
                  </p>
                  <time
                    className="text-sm text-gray-400"
                    dateTime={post.createdAt}
                  >
                    {new Date(post.createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold">WriteSpace</span>
            <p className="text-gray-400 text-sm mt-1">
              © 2024 WriteSpace. All rights reserved.
            </p>
          </div>
          <nav className="flex gap-6" aria-label="Footer navigation">
            <Link
              to="/login"
              className="text-gray-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-gray-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded"
            >
              Register
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
