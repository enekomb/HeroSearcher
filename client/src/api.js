import { BASE_PATH } from "./basePath";

const TOKEN_KEY = "hs_token";
export const SESSION_EXPIRED = "session-expired";

/** `code` says what went wrong; `details` has the numbers that its message needs. */
export class ApiError extends Error {
  constructor({ code = "unexpected", details = {} } = {}) {
    super(code);
    this.code = code;
    this.details = details;
  }
}

function readStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

let sessionToken = readStoredToken();

export function hasSession() {
  return Boolean(sessionToken);
}

export function saveToken(token) {
  sessionToken = token;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Private browsing may forbid storage: the session lasts until the page is closed.
  }
}

async function request(path, { method = "GET", body } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (sessionToken) headers.Authorization = `Bearer ${sessionToken}`;
  let response;
  try {
    response = await fetch(`${BASE_PATH}/api${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError({ code: "offline" });
  }
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (response.ok) return data;
  if (data?.code === "sessionExpired") window.dispatchEvent(new Event(SESSION_EXPIRED));
  throw new ApiError(data ?? {});
}

export const api = {
  register: (credentials) => request("/auth/register", { method: "POST", body: credentials }),
  signIn: (credentials) => request("/auth/login", { method: "POST", body: credentials }),
  enterAsGuest: (credentials) => request("/auth/guest", { method: "POST", body: credentials }),
  fetchUser: () => request("/me"),
  searchHeroes: (name) => request(`/heroes/search?name=${encodeURIComponent(name)}`),
  fetchFeaturedHeroes: () => request("/heroes/random"),
  fetchCards: () => request("/cards"),
  buyPack: () => request("/cards/buy", { method: "POST" }),
  sellCard: (id) => request(`/cards/${id}/sell`, { method: "POST" }),
  saveDeck: (cardIds) => request("/deck", { method: "PUT", body: { cardIds } }),
  playMatch: () => request("/matches", { method: "POST" }),
  fetchMatches: () => request("/matches"),
  fetchFavourites: () => request("/favourites"),
  addFavourite: (heroId) => request("/favourites", { method: "POST", body: { heroId } }),
  removeFavourite: (id) => request(`/favourites/${id}`, { method: "DELETE" }),
};
