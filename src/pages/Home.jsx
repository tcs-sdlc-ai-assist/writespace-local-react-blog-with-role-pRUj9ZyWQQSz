import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../utils/storage';
import { getSession } from '../utils/auth';
import BlogCard from '../components/BlogCard';

/**
 * Home page – authenticated blog list at /blogs.
 * Displays all posts sorted by createdAt descending, rendered in a responsive
 * grid of BlogCard components. Shows an empty state when no posts exist.
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const sorted = [...allPosts].sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime() || 0;
        const dateB = new Date(b.createdAt).getTime() || 0;
        return dateB - dateA;
      });
      setPosts(sorted);
    } catch (err) {
      setError('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-gray-500 text-lg">Loading posts…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Posts</h1>
        <Link
          to="/write"
          className="bg-violet-600 text-white rounded-lg px-4 py-2 font-medium transition-colors duration-150 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
        >
          Write New Post
        </Link>
      </div>

      {/* Posts grid or empty state */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <BlogCard post={post} index={index} key={post.id} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-2xl font-semibold text-gray-800">No posts yet!</p>
          <p className="mt-2 text-gray-500">
            Be the first to share your thoughts.
          </p>
          <Link
            to="/write"
            className="mt-6 bg-violet-600 text-white rounded-lg px-6 py-3 font-medium transition-colors duration-150 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            Write Your First Post
          </Link>
        </div>
      )}
    </div>
  );
}

export default Home;
