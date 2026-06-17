/**
 * Storage utility for WriteSpace.
 * Provides helpers to read/write posts and users in localStorage.
 */

const POSTS_KEY = 'writespace_posts';
const USERS_KEY = 'writespace_users';

/**
 * Retrieve all posts from localStorage.
 * @returns {Array} Array of post objects, or [] on any error.
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist posts to localStorage.
 * @param {Array} posts - Array of post objects to save.
 */
export function savePosts(posts) {
  try {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Silently handle quota or serialisation errors.
  }
}

/**
 * Retrieve all users from localStorage.
 * @returns {Array} Array of user objects, or [] on any error.
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist users to localStorage.
 * @param {Array} users - Array of user objects to save.
 */
export function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Silently handle quota or serialisation errors.
  }
}
