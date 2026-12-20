// Keeps the signed-in user's name in the browser. Never stores "undefined".
const bad = (v) => !v || v === 'undefined' || v === 'null';

const nameFromToken = (token) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return bad(payload.fullName) ? '' : payload.fullName;
  } catch {
    return '';
  }
};

// Name to show in the menu, or null when nobody is signed in
export const getUserName = () => {
  const name = localStorage.getItem('fullName');
  if (!bad(name)) return name;
  const token = localStorage.getItem('token');
  if (bad(token)) {
    localStorage.removeItem('fullName');
    return null;
  }
  return nameFromToken(token) || 'My account';
};

// Call after a successful sign in
export const saveSession = (data, email = '') => {
  const name = (!bad(data.fullName) && data.fullName) || nameFromToken(data.token || '') || email.split('@')[0] || 'My account';
  localStorage.setItem('token', data.token);
  localStorage.setItem('fullName', name);
};

export const clearSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('fullName');
};
