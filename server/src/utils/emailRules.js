const ADMIN_FACULTY_DOMAIN = 'mitsgwalior.in';
const STUDENT_DOMAIN = 'mitsgwl.ac.in';

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function getDomain(email) {
  const normalized = normalizeEmail(email);
  const at = normalized.lastIndexOf('@');
  if (at === -1) return '';
  return normalized.slice(at + 1);
}

function isAllowedLoginDomain(email) {
  const d = getDomain(email);
  return d === ADMIN_FACULTY_DOMAIN || d === STUDENT_DOMAIN;
}

function assertEmailMatchesRole(email, role) {
  const d = getDomain(email);

  if (role === 'student' && d !== STUDENT_DOMAIN) {
    const err = new Error(`Students must use @${STUDENT_DOMAIN}`);
    err.statusCode = 400;
    throw err;
  }

  if ((role === 'admin' || role === 'faculty') && d !== ADMIN_FACULTY_DOMAIN) {
    const err = new Error(`${role} must use @${ADMIN_FACULTY_DOMAIN}`);
    err.statusCode = 400;
    throw err;
  }
}

module.exports = {
  ADMIN_FACULTY_DOMAIN,
  STUDENT_DOMAIN,
  normalizeEmail,
  getDomain,
  isAllowedLoginDomain,
  assertEmailMatchesRole
};
