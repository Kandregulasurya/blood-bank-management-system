// Central API configuration.
// VITE_API_URL is set in `.env.production` (or in your hosting provider's
// environment variables) to the deployed backend URL, e.g.
//   VITE_API_URL=https://blood-bank-management-system-0d24.onrender.com
// When it is missing (local development), we fall back to localhost.
const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Remove any trailing slash so we can safely append `/api/...`.
export const BACKEND_URL = rawUrl.replace(/\/+$/, "");

// Base URL for all backend endpoints.
export const API_BASE = `${BACKEND_URL}/api`;

export default BACKEND_URL;
