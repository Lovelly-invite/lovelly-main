// Standalone data service — no external backend needed.
// Orders and auth are stored in localStorage.

const ORDERS_KEY = 'lovelly_orders';
const ADMIN_KEY  = 'lovelly_admin_authed';

// ── Orders ──────────────────────────────────────────────────────────────────
export const OrderService = {
  list() {
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    } catch { return []; }
  },

  create(data) {
    const orders = this.list();
    const order = {
      ...data,
      id: Date.now().toString(),
      created_date: new Date().toISOString(),
      status: 'pending',
    };
    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    return order;
  },

  update(id, patch) {
    const orders = this.list().map(o => o.id === id ? { ...o, ...patch } : o);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    return orders.find(o => o.id === id);
  },

  delete(id) {
    const orders = this.list().filter(o => o.id !== id);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  },
};

// ── Admin auth ───────────────────────────────────────────────────────────────
// Change this password to whatever you like.
const ADMIN_PASSWORD = 'lovelly2025';

export const AdminAuth = {
  login(password) {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_KEY, '1');
      return true;
    }
    return false;
  },
  logout() {
    sessionStorage.removeItem(ADMIN_KEY);
  },
  isAuthed() {
    return sessionStorage.getItem(ADMIN_KEY) === '1';
  },
};
