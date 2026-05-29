const API_BASE = import.meta.env.VITE_API_URL || "/api";

const request = async (endpoint, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "Request failed");
    error.status = response.status;
    error.errors = data.errors;
    throw error;
  }

  return data;
};

export const api = {
  health: () => request("/health"),
  login: (body) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  getMe: () => request("/auth/me"),
  createSubmission: (body) =>
    request("/submissions", { method: "POST", body: JSON.stringify(body) }),
  getSubmissions: () => request("/submissions"),
  updateSubmissionStatus: (id, status) =>
    request(`/submissions/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  deleteSubmission: (id) =>
    request(`/submissions/${id}`, { method: "DELETE" }),
};
