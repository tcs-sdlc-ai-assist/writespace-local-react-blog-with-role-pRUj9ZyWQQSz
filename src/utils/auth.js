const SESSION_KEY = 'writespace_session';

/**
 * Reads the current session from localStorage.
 * @returns {object|null} The parsed session object, or null if none exists or on error.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Persists a session object to localStorage.
 * @param {object} sessionObj - The session data to store.
 */
export function setSession(sessionObj) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
  } catch {
    // Silently handle storage errors (e.g. quota exceeded, private browsing).
  }
}

/**
 * Removes the current session from localStorage.
 */
export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Silently handle storage errors.
  }
}
