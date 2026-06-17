import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * WriteBlog page — handles both creating a new post (/write)
 * and editing an existing post (/edit/:id).
 */
function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({ title: '', content: '' });
  const [session, setSession] = useState(null);

  // Resolve session on mount
  useEffect(() => {
    const currentSession = getSession();
    if (!currentSession) {
      navigate('/login');
      return;
    }
    setSession(currentSession);
  }, [navigate]);

  // Edit-mode: load existing post and verify ownership
  useEffect(() => {
    if (!isEditMode || !session) {
      return;
    }

    const posts = getPosts();
    const post = posts.find((p) => p.id === id);

    if (!post) {
      navigate('/blogs');
      return;
    }

    // Ownership check — only admins or the author may edit
    if (session.role !== 'admin' && post.authorId !== session.userId) {
      navigate('/blogs');
      return;
    }

    setTitle(post.title || '');
    setContent(post.content || '');
  }, [id, isEditMode, session, navigate]);

  /**
   * Validate form fields.
   * @returns {boolean} true when all fields are valid.
   */
  function validate() {
    const newErrors = { title: '', content: '' };
    let valid = true;

    if (title.trim().length < 2) {
      newErrors.title = 'Title must be at least 2 characters.';
      valid = false;
    } else if (title.trim().length > 100) {
      newErrors.title = 'Title must be 100 characters or fewer.';
      valid = false;
    }

    if (content.trim().length < 10) {
      newErrors.content = 'Content must be at least 10 characters.';
      valid = false;
    } else if (content.trim().length > 5000) {
      newErrors.content = 'Content must be 5000 characters or fewer.';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  }

  /**
   * Handle form submission for both create and edit modes.
   * @param {React.FormEvent} e
   */
  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (isEditMode) {
      const posts = getPosts();
      const updatedPosts = posts.map((p) => {
        if (p.id === id) {
          return { ...p, title: title.trim(), content: content.trim() };
        }
        return p;
      });
      savePosts(updatedPosts);
      navigate(`/blog/${id}`);
    } else {
      const newPost = {
        id: crypto.randomUUID(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString(),
        authorId: session.userId,
        authorName: session.displayName,
      };
      const posts = getPosts();
      posts.push(newPost);
      savePosts(posts);
      navigate('/blogs');
    }
  }

  /**
   * Navigate back — go to previous page or fall back to /blogs.
   */
  function handleCancel() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/blogs');
    }
  }

  // Wait for session to resolve before rendering the form
  if (!session) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        {isEditMode ? 'Edit Post' : 'Create New Post'}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Title field */}
        <div>
          <label
            htmlFor="post-title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title
          </label>
          <input
            id="post-title"
            type="text"
            required
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your post title"
            className={`w-full rounded-lg border px-4 py-2 text-gray-900 placeholder-gray-400 transition focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          <div className="flex items-center justify-between mt-1">
            {errors.title ? (
              <p className="text-sm text-red-600" role="alert">
                {errors.title}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400">
              {title.length}/100
            </span>
          </div>
        </div>

        {/* Content field */}
        <div>
          <label
            htmlFor="post-content"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Content
          </label>
          <textarea
            id="post-content"
            required
            rows={12}
            maxLength={5000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your blog content here…"
            className={`w-full rounded-lg border px-4 py-2 text-gray-900 placeholder-gray-400 transition resize-y focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
              errors.content ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          <div className="flex items-center justify-between mt-1">
            {errors.content ? (
              <p className="text-sm text-red-600" role="alert">
                {errors.content}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400">
              {content.length}/5000
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            className="rounded-lg bg-violet-600 px-6 py-2.5 text-white font-semibold shadow transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            {isEditMode ? 'Update' : 'Publish'}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-lg border border-gray-300 px-6 py-2.5 text-gray-700 font-semibold transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default WriteBlog;
