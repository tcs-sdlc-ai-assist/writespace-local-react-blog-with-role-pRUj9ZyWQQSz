import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getSession } from '../utils/auth';

/**
 * Cycling top-border color palette for blog cards.
 * @type {string[]}
 */
const BORDER_COLORS = [
  'border-violet-500',
  'border-indigo-500',
  'border-blue-500',
  'border-emerald-500',
  'border-amber-500',
  'border-rose-500',
];

/**
 * Background colors for the initial-based author avatar, cycled by the first
 * character code of the author name so each author gets a stable colour.
 * @type {string[]}
 */
const AVATAR_BG_COLORS = [
  'bg-violet-500',
  'bg-indigo-500',
  'bg-blue-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-rose-500',
];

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
 * Returns the first character of a name string, uppercased.
 * Falls back to '?' when the name is empty or falsy.
 * @param {string} name - Author display name.
 * @returns {string} A single uppercase character.
 */
function getInitial(name) {
  if (!name || typeof name !== 'string') return '?';
  return name.trim().charAt(0).toUpperCase() || '?';
}

/**
 * Builds a stable avatar background class from the author name.
 * @param {string} name - Author display name.
 * @returns {string} A Tailwind bg-* class.
 */
function avatarBgClass(name) {
  if (!name) return AVATAR_BG_COLORS[0];
  const code = name.charCodeAt(0) || 0;
  return AVATAR_BG_COLORS[code % AVATAR_BG_COLORS.length];
}

/**
 * Formats a date value using the browser locale.
 * @param {string|number|Date} dateValue - Raw date value.
 * @returns {string} Locale-formatted date string, or '—' on invalid input.
 */
function formatDate(dateValue) {
  try {
    const d = new Date(dateValue);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString();
  } catch {
    return '—';
  }
}

/**
 * Builds a plain-text excerpt from post content.
 * @param {string} content - Full post content.
 * @param {number} [maxLen=120] - Maximum character length before truncation.
 * @returns {string} Truncated excerpt with trailing '…' when needed.
 */
function buildExcerpt(content, maxLen = 120) {
  if (!content || typeof content !== 'string') return '';
  if (content.length <= maxLen) return content;
  return content.slice(0, maxLen) + '...';
}

/**
 * A reusable blog-post card with a colourful top border, excerpt, author
 * avatar, date, and a conditional edit action.
 *
 * @param {object} props
 * @param {object} props.post - Post object with id, title, content, authorName, authorId, createdAt.
 * @param {number} props.index - Position index used to cycle the top-border colour.
 * @returns {JSX.Element}
 */
function BlogCard({ post, index }) {
  const session = getSession();
  const borderColor = BORDER_COLORS[index % BORDER_COLORS.length];

  const canEdit =
    session !== null &&
    (session.role === 'admin' || session.userId === post.authorId);

  const initial = getInitial(post.authorName);
  const bgClass = avatarBgClass(post.authorName);

  return (
    <div
      className={`border-t-4 ${borderColor} rounded-xl bg-white shadow transition-shadow duration-200 hover:shadow-md`}
    >
      {/* Card body wrapped in a link to the blog detail page */}
      <Link
        to={`/blog/${post.id}`}
        className="block p-5 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 rounded-xl"
        aria-label={`Read post: ${post.title || 'Untitled'}`}
      >
        {/* Title */}
        <h3 className="truncate text-lg font-bold text-gray-900">
          {post.title || 'Untitled'}
        </h3>

        {/* Excerpt */}
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {buildExcerpt(post.content)}
        </p>
      </Link>

      {/* Bottom row: author info + date + edit action */}
      <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3">
        {/* Author avatar + date */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Initial-based avatar */}
          <span
            className={`${bgClass} flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white`}
            role="img"
            aria-label={`Avatar for ${post.authorName || 'Unknown'}`}
          >
            {initial}
          </span>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-800">
              {post.authorName || 'Unknown'}
            </p>
            <p className="text-xs text-gray-500">
              {formatDate(post.createdAt)}
            </p>
          </div>
        </div>

        {/* Edit action – only visible to admins or the post author */}
        {canEdit && (
          <Link
            to={`/edit/${post.id}`}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-violet-600 transition-colors duration-150 hover:bg-violet-50 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2"
            aria-label={`Edit post: ${post.title || 'Untitled'}`}
          >
            <PencilIcon />
            <span className="sr-only sm:not-sr-only">Edit</span>
          </Link>
        )}
      </div>
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string,
    content: PropTypes.string,
    authorName: PropTypes.string,
    authorId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default BlogCard;
