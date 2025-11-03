// frontend/public/api.js
// Simple fetch helpers used across the frontend.
// Make sure this file is placed at frontend/public/api.js

const API_BASE = 'http://127.0.0.1:5000/api'; // <- backend base (match your backend host and port)

async function safeJson(res) {
  try {
    return await res.json();
  } catch (e) {
    return { success: false, error: 'Invalid JSON response' };
  }
}

export async function apiGet(path) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    return await safeJson(res);
  } catch (err) {
    console.error('GET error:', err);
    return { success: false, error: err.message || 'Network error' };
  }
}

export async function apiPost(path, body) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    });
    return await safeJson(res);
  } catch (err) {
    console.error('POST error:', err);
    return { success: false, error: err.message || 'Network error' };
  }
}

export async function apiPut(path, body) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : null,
    });
    return await safeJson(res);
  } catch (err) {
    console.error('PUT error:', err);
    return { success: false, error: err.message || 'Network error' };
  }
}

export async function apiDelete(path) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    return await safeJson(res);
  } catch (err) {
    console.error('DELETE error:', err);
    return { success: false, error: err.message || 'Network error' };
  }
}
