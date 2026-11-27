const API_BASE = '/api';

function getAuthHeaders() {
  const token = localStorage.getItem('veritas_token');
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // Health
  async getHealth() {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },

  // Auth
  async register(data) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Registration failed');
    }
    return res.json();
  },

  async login(data) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Login failed');
    }
    return res.json();
  },

  async getMe() {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Unauthorized');
    return res.json();
  },

  async forgotPassword(email) {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return res.json();
  },

  async resetPassword(data) {
    const res = await fetch(`${API_BASE}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Password reset failed');
    }
    return res.json();
  },

  // Multimodal Analysis
  async analyzeText(payload) {
    const res = await fetch(`${API_BASE}/analyze/text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Text analysis failed');
    }
    return res.json();
  },

  async analyzeImage(file, notes = '') {
    const formData = new FormData();
    formData.append('file', file);
    if (notes) formData.append('notes', notes);

    const res = await fetch(`${API_BASE}/analyze/image`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Image forensic analysis failed');
    }
    return res.json();
  },

  async analyzeVideo(file) {
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_BASE}/analyze/video`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Video deepfake analysis failed');
    }
    return res.json();
  },

  // Evidence
  async searchEvidence(query, limit = 10) {
    const res = await fetch(`${API_BASE}/evidence/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, limit })
    });
    if (!res.ok) throw new Error('Evidence retrieval failed');
    return res.json();
  },

  async getEvidenceSources() {
    const res = await fetch(`${API_BASE}/evidence/sources`);
    return res.json();
  },

  // History & Dashboard Stats
  async getHistory(filters = {}) {
    const params = new URLSearchParams();
    if (filters.contentType && filters.contentType !== 'all') params.append('content_type', filters.contentType);
    if (filters.status && filters.status !== 'all') params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    if (filters.limit) params.append('limit', filters.limit);

    const res = await fetch(`${API_BASE}/history?${params.toString()}`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch verification history');
    return res.json();
  },

  async getDashboardStats() {
    const res = await fetch(`${API_BASE}/history/stats`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

  async deleteRecord(verificationId) {
    const res = await fetch(`${API_BASE}/history/${verificationId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete verification record');
    return res.json();
  },

  // Reports
  async getReport(id) {
    const res = await fetch(`${API_BASE}/reports/${id}`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Report not found');
    return res.json();
  },

  getPdfDownloadUrl(id) {
    return `${API_BASE}/reports/${id}/download-pdf`;
  }
};
