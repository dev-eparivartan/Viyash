/**
 * Centralized API Configuration for Viyash Website.
 * Configurable via Vite environment variable VITE_API_BASE_URL.
 * Defaults to the active backend server.
 */
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://viyash.whysocial.in'
).replace(/\/+$/, '');

export const CONTACT_API_ENDPOINT = `${API_BASE_URL}/apis/getInTouch`;
export const CAREERS_API_ENDPOINT = `${API_BASE_URL}/apis/joinOurTeam`;
