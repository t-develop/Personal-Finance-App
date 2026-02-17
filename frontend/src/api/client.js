const BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (res.status === 401 || res.status === 403) {
    window.location.href = "/.auth/login/github";
    return;
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function getMe() {
  const res = await fetch("/.auth/me");
  const data = await res.json();
  return data.clientPrincipal;
}

// Accounts
export const getAccounts = () => request("/accounts");
export const createAccount = (body) =>
  request("/accounts", { method: "POST", body: JSON.stringify(body) });
export const updateAccount = (id, body) =>
  request(`/accounts/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteAccount = (id) =>
  request(`/accounts/${id}`, { method: "DELETE" });

// Fixed Payments
export const getFixedPayments = () => request("/fixed-payments");
export const createFixedPayment = (body) =>
  request("/fixed-payments", { method: "POST", body: JSON.stringify(body) });
export const updateFixedPayment = (id, body) =>
  request(`/fixed-payments/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
export const deleteFixedPayment = (id) =>
  request(`/fixed-payments/${id}`, { method: "DELETE" });

// Credit Cards
export const getCreditCards = () => request("/credit-cards");
export const createCreditCard = (body) =>
  request("/credit-cards", { method: "POST", body: JSON.stringify(body) });
export const updateCreditCard = (id, body) =>
  request(`/credit-cards/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteCreditCard = (id) =>
  request(`/credit-cards/${id}`, { method: "DELETE" });

// Monthly Records
export const getMonthlyRecords = (yearMonth) =>
  request(`/monthly/${yearMonth}`);
export const saveMonthlyRecords = (yearMonth, body) =>
  request(`/monthly/${yearMonth}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
