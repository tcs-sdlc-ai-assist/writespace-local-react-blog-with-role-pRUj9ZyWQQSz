import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getSession } from '../utils/auth';
import { getAvatar } from '../components/Avatar';

/**
 * ReadBlog page — displays a single blog post at /blog/:id.
 * Supports edit/delete actions for the post author or admin users.
 */
function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const posts = getPosts();
  const post = posts.find((p) => p.id === id);
  const session = getSession();

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <p className="text-xl text-gray-700 mb-4">Post not found</p>
        <Link
          to="/blogs"
          className="text-violet-600 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-violet-500 rounded"
        >
          ← Back to posts
        </Link>
      </div>
    );
  }

  const role = post.authorId === 'admin' ? 'admin' : 'user';
  const canModify =
    session &&
    (session.role === 'admin' || session.userId === post.authorId);

  const formattedDate = new Date(post.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  /**
   * Handles post deletion after user confirmation.
   */
  function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    );
    if (!confirmed) {
      return;
    }
    const filtered = getPosts().filter((p) => p.id !== post.id);
    savePosts(filtered);
    navigate('/blogs');
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        to="/blogs"
        className="text-violet-600 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-violet-500 rounded"
      >
        ← Back to posts
      </Link>

      <article className="mt-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

        {/* Author info row */}
        <div className="flex items-center gap-3 mb-6">
          {getAvatar(role)}
          <div>
            <p className="font-semibold text-gray-800">{post.authorName}</p>
            <time className="text-sm text-gray-500" dateTime={post.createdAt}>
              {formattedDate}
            </time>
          </div>
        </div>

        {/* Full content */}
        <div className="prose max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
          {post.content}
        </div>

        {/* Action buttons */}
        {canModify && (
          <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-200">
            <Link
              to={`/edit/${post.id}`}
              className="inline-block rounded-lg bg-violet-600 px-6 py-2 text-white font-semibold shadow transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-block rounded-lg bg-red-600 px-6 py-2 text-white font-semibold shadow transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Delete
            </button>
          </div>
        )}
      </article>
    </div>
  );
}

export default ReadBlog;
