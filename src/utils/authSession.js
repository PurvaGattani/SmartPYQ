const SESSION_KEY = "smartpyq-session";
const PROFILE_KEY = "smartpyq-profile";

export const ALLOWED_EMAIL_DOMAINS = ["rbunagpur.in", "rknec.edu"];

export function validateRbuEmail(email) {
  const normalized = (email || "").trim().toLowerCase();
  const atIndex = normalized.lastIndexOf("@");
  if (atIndex <= 0) {
    return { valid: false, error: "Please enter a valid institutional email address." };
  }

  const domain = normalized.slice(atIndex + 1);
  if (!ALLOWED_EMAIL_DOMAINS.includes(domain)) {
    return {
      valid: false,
      error: "Access is restricted to @rbunagpur.in or @rknec.edu email addresses."
    };
  }

  return { valid: true, email: normalized, domain };
}

export function getDisplayNameFromEmail(email) {
  const localPart = (email || "").split("@")[0] || "Student";
  const cleaned = localPart.replace(/[._-]+/g, " ").trim();
  if (!cleaned) return "Student";
  return cleaned
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getInitials(name) {
  const parts = (name || "ST").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSession(email) {
  const name = getDisplayNameFromEmail(email);
  const session = {
    email: email.trim().toLowerCase(),
    name,
    initials: getInitials(name),
    role: "student",
    loggedInAt: new Date().toISOString()
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

const defaultProfile = {
  university: "Ramdeobaba University, Nagpur",
  course: "B.Tech",
  department: "Computer Science and Engineering",
  semester: "Not set"
};

export function getAcademicProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? { ...defaultProfile, ...JSON.parse(raw) } : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

export function saveAcademicProfile(updates) {
  const next = { ...getAcademicProfile(), ...updates };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
  return next;
}
