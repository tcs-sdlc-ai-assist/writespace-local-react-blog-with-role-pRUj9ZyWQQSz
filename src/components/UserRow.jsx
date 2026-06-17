import React from 'react';
import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * Role badge style lookup keyed by role string.
 * @type {Record<string, string>}
 */
const ROLE_BADGE_CLASSES = {
  admin: 'bg-violet-100 text-violet-700',
  user: 'bg-indigo-100 text-indigo-700',
};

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
 * Determines whether the delete action is disabled and returns the reason.
 * @param {object} user - The user object for this row.
 * @param {string} currentUserId - The id of the currently signed-in user.
 * @returns {{ disabled: boolean, tooltip: string }}
 */
function getDeleteState(user, currentUserId) {
  if (user.username === 'admin') {
    return { disabled: true, tooltip: 'Cannot delete admin' };
  }
  if (user.id === currentUserId) {
    return { disabled: true, tooltip: 'Cannot delete yourself' };
  }
  return { disabled: false, tooltip: 'Delete user' };
}

/**
 * Formats a date value using the browser locale.
 * @param {string|number|Date} dateValue - Raw date value.
 * @returns {string} Locale-formatted date string, or '—' on invalid input.
 */
function formatDate(dateValue) {
  try {
    const d = new Date(dateValue);
    if (Number.isNaN(d.getTime())) {
      return '—';
    }
    return d.toLocaleDateString();
  } catch {
    return '—';
  }
}

/**
 * Renders a single user as a desktop table row (visible md+) and a mobile
 * stacked card (visible below md). Used inside the UserManagement page.
 *
 * @param {object} props
 * @param {object} props.user - User object with id, displayName, username, role, createdAt.
 * @param {string} props.currentUserId - The id of the currently authenticated user.
 * @param {function} props.onDelete - Callback invoked with user.id when the delete button is clicked.
 * @returns {JSX.Element}
 */
function UserRow({ user, currentUserId, onDelete }) {
  const { disabled, tooltip } = getDeleteState(user, currentUserId);
  const badgeClasses = ROLE_BADGE_CLASSES[user.role] || ROLE_BADGE_CLASSES.user;
  const formattedDate = formatDate(user.createdAt);

  const deleteButton = (
    <button
      type="button"
      disabled={disabled}
      title={tooltip}
      aria-label={disabled ? tooltip : `Delete ${user.displayName || user.username}`}
      onClick={() => {
        if (!disabled) {
          onDelete(user.id);
        }
      }}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 ${
        disabled
          ? 'cursor-not-allowed bg-gray-100 text-gray-400'
          : 'bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700'
      }`}
    >
      <TrashIcon />
      <span className="sr-only sm:not-sr-only">Delete</span>
    </button>
  );

  return (
    <>
      {/* ── Desktop table row (hidden below md) ── */}
      <tr className="hidden border-b border-gray-100 transition-colors duration-150 hover:bg-gray-50 md:table-row">
        {/* Avatar */}
        <td className="px-4 py-3">
          <div className="flex items-center justify-center">
            {getAvatar(user.role)}
          </div>
        </td>

        {/* Display name */}
        <td className="px-4 py-3 text-sm font-medium text-gray-900">
          {user.displayName || '—'}
        </td>

        {/* Username */}
        <td className="px-4 py-3 text-sm text-gray-600">
          {user.username}
        </td>

        {/* Role badge */}
        <td className="px-4 py-3">
          <span
            className={`${badgeClasses} inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize`}
            role="status"
          >
            {user.role}
          </span>
        </td>

        {/* Created date */}
        <td className="px-4 py-3 text-sm text-gray-500">
          {formattedDate}
        </td>

        {/* Delete action */}
        <td className="px-4 py-3 text-right">
          {deleteButton}
        </td>
      </tr>

      {/* ── Mobile stacked card (visible below md) ── */}
      <tr className="md:hidden">
        <td colSpan="100%">
          <div className="mb-3 rounded-xl bg-white p-4 shadow transition-shadow duration-200 hover:shadow-md">
            {/* Header: avatar + name + role */}
            <div className="flex items-center gap-3">
              {getAvatar(user.role)}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {user.displayName || '—'}
                </p>
                <p className="truncate text-xs text-gray-500">
                  @{user.username}
                </p>
              </div>
              <span
                className={`${badgeClasses} shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize`}
                role="status"
              >
                {user.role}
              </span>
            </div>

            {/* Details row */}
            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="text-xs text-gray-500">
                Joined {formattedDate}
              </span>
              {deleteButton}
            </div>
          </div>
        </td>
      </tr>
    </>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string,
    username: PropTypes.string.isRequired,
    role: PropTypes.oneOf(['admin', 'user']).isRequired,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  currentUserId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default UserRow;
