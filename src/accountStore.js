const ACCOUNTS_KEY = "driveeasy-client-accounts";
const CLIENT_SESSION_KEY = "driveeasy-client-session";
const CLIENT_SESSION_CHANGE_EVENT = "driveeasy-client-session-change";

function notifyClientSessionChanged() {
  window.dispatchEvent(new Event(CLIENT_SESSION_CHANGE_EVENT));
}

function readAccounts() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function registerAccount(account) {
  const accounts = readAccounts();
  const email = account.email.trim().toLowerCase();
  if (accounts.some((saved) => saved.email === email)) return { ok: false, message: "An account with this email already exists. Please sign in." };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, { name: account.name.trim(), email, password: account.password }]));
  return { ok: true };
}

export function signInAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !password) return null;
  const account = readAccounts().find((saved) => saved.email === normalizedEmail && saved.password === password);
  // This frontend demo has no server, so let visitors continue even when
  // they have not created a locally saved account yet.
  const session = account
    ? { name: account.name, email: account.email }
    : { name: normalizedEmail.split("@")[0], email: normalizedEmail };
  sessionStorage.setItem(CLIENT_SESSION_KEY, JSON.stringify(session));
  notifyClientSessionChanged();
  return session;
}

export function getClientSession() {
  try {
    return JSON.parse(sessionStorage.getItem(CLIENT_SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function signOutAccount() {
  sessionStorage.removeItem(CLIENT_SESSION_KEY);
  notifyClientSessionChanged();
}

export function subscribeToClientSession(listener) {
  window.addEventListener(CLIENT_SESSION_CHANGE_EVENT, listener);
  return () => window.removeEventListener(CLIENT_SESSION_CHANGE_EVENT, listener);
}
