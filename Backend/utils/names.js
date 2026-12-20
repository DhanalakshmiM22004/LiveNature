// Finds the person's name in an account, even for older accounts that saved it under another field name.
const KEYS = ['fullName', 'fullname', 'full_name', 'FullName', 'name', 'Name', 'username', 'userName', 'displayName'];

exports.pickName = (raw) => {
  if (!raw) return '';
  for (const k of KEYS) {
    if (typeof raw[k] === 'string' && raw[k].trim()) return raw[k].trim();
  }
  const first = raw.firstName || raw.firstname || '';
  const last = raw.lastName || raw.lastname || '';
  return `${first} ${last}`.trim();
};

// "dhanalakshmi.22004@gmail.com" -> "Dhanalakshmi"  (used only when no name is saved)
exports.prettyName = (email) => {
  const words = String(email || '')
    .split('@')[0]
    .split(/[._\-+]+/)
    .filter((w) => w && !/^\d+$/.test(w))
    .map((w) => w.replace(/\d+$/, ''))
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  return words.join(' ') || 'My account';
};
