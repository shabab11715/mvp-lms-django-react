import { apiFetch, setTokens, clearTokens } from "./api";

export async function login(username, password) {
  const data = await apiFetch("/auth/login/", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  setTokens(data);
  return data;
}

export async function register(payload) {
  return apiFetch("/auth/register/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function logout() {
  clearTokens();
}
