import React from 'react';
import PropTypes from 'prop-types';

/**
 * Returns a styled avatar span element based on the user role.
 * @param {'admin' | 'user'} role - The role of the user.
 * @returns {JSX.Element} A circular span containing a role-specific emoji.
 */
export function getAvatar(role) {
  const isAdmin = role === 'admin';
  const emoji = isAdmin ? '👑' : '📖';
  const bgClass = isAdmin ? 'bg-violet-600' : 'bg-indigo-500';

  return (
    <span
      className={`${bgClass} w-10 h-10 rounded-full flex items-center justify-center text-white text-lg`}
      role="img"
      aria-label={isAdmin ? 'Admin avatar' : 'User avatar'}
    >
      {emoji}
    </span>
  );
}

getAvatar.propTypes = {
  role: PropTypes.oneOf(['admin', 'user']),
};

export default getAvatar;
