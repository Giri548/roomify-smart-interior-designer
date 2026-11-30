const RoomifyApiClient = {
  baseUrl: 'http://127.0.0.1:5000/api',
  async request(path, options = {}) {
    const res = await fetch(`${this.baseUrl}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'API request failed');
    return data;
  },
  getDesigns(params = '') {
    return this.request(`/designs${params ? '?' + params : ''}`);
  },
  getAdminStats() {
    return this.request('/admin/stats');
  }
};
