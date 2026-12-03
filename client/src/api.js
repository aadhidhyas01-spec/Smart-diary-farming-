const API_BASE = 'http://localhost:5001/api';

const INITIAL_DEMO_DATA = {
  cattle: [
    { _id: 'c1', tagId: 'COW-101', name: 'Lakshmi', breed: 'Jersey', age: 4, gender: 'Female', status: 'Healthy', notes: 'High yield' },
    { _id: 'c2', tagId: 'COW-102', name: 'Ganga', breed: 'Holstein Friesian', age: 5, gender: 'Female', status: 'Healthy', notes: '' },
    { _id: 'c3', tagId: 'COW-103', name: 'Kaveri', breed: 'Gir', age: 3, gender: 'Female', status: 'Under Treatment', notes: 'Routine checkup' },
  ],
  milk: [
    { _id: 'm1', date: '2026-12-03', cattleTag: 'COW-101', morningLitres: 12.5, eveningLitres: 11.0, totalLitres: 23.5, notes: '' },
    { _id: 'm2', date: '2026-12-03', cattleTag: 'COW-102', morningLitres: 15.0, eveningLitres: 13.5, totalLitres: 28.5, notes: '' },
  ],
  health: [
    { _id: 'h1', cattleTag: 'COW-103', date: '2026-12-02', condition: 'Mild Fever', treatment: 'Antipyretic', vaccination: 'FMD', vetName: 'Dr. Kumar', nextCheckup: '2026-12-10' },
  ],
  feeding: [
    { _id: 'f1', date: '2026-12-03', cattleGroup: 'Milking Cows', feedType: 'Green Fodder & Silage', quantityKg: 45, schedule: 'Morning', notes: '' },
  ],
  customers: [
    { _id: 'cu1', name: 'Sri Murugan Dairy', phone: '9876543210', address: 'Coimbatore', email: 'murugan@example.com' },
    { _id: 'cu2', name: 'Fresh Milk Depot', phone: '9876501234', address: 'Erode', email: 'fresh@example.com' },
  ],
  sales: [
    { _id: 's1', date: '2026-12-03', customerName: 'Sri Murugan Dairy', quantityLitres: 30, pricePerLitre: 52, totalAmount: 1560, paymentStatus: 'Paid' },
    { _id: 's2', date: '2026-12-03', customerName: 'Fresh Milk Depot', quantityLitres: 20, pricePerLitre: 50, totalAmount: 1000, paymentStatus: 'Pending' },
  ],
};

function getDemoStore() {
  const saved = localStorage.getItem('sdf_demo_db');
  if (saved) return JSON.parse(saved);
  localStorage.setItem('sdf_demo_db', JSON.stringify(INITIAL_DEMO_DATA));
  return INITIAL_DEMO_DATA;
}

function saveDemoStore(db) {
  localStorage.setItem('sdf_demo_db', JSON.stringify(db));
}

function handleDemoRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const db = getDemoStore();

  if (path === '/dashboard') {
    const totalCattle = db.cattle.length;
    const healthyCattle = db.cattle.filter((c) => c.status === 'Healthy').length;
    const totalMilkLitres = db.milk.reduce((s, r) => s + Number(r.totalLitres || 0), 0);
    const totalRevenue = db.sales.reduce((s, r) => s + Number(r.totalAmount || 0), 0);
    const pendingPayments = db.sales
      .filter((s) => s.paymentStatus === 'Pending')
      .reduce((s, r) => s + Number(r.totalAmount || 0), 0);

    return {
      stats: {
        totalCattle,
        healthyCattle,
        totalMilkLitres: Number(totalMilkLitres.toFixed(2)),
        healthCount: db.health.length,
        feedingCount: db.feeding.length,
        customerCount: db.customers.length,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        pendingPayments: Number(pendingPayments.toFixed(2)),
      },
      recentMilk: db.milk.slice(0, 5),
      recentSales: db.sales.slice(0, 5),
    };
  }

  const [, resource, id] = path.split('/');
  if (!db[resource]) throw new Error(`Unknown demo resource: ${resource}`);

  if (method === 'GET') return db[resource];

  const body = options.body ? JSON.parse(options.body) : {};
  if (resource === 'milk') {
    const m = Number(body.morningLitres) || 0;
    const e = Number(body.eveningLitres) || 0;
    body.totalLitres = Number((m + e).toFixed(2));
  }
  if (resource === 'sales') {
    const q = Number(body.quantityLitres) || 0;
    const p = Number(body.pricePerLitre) || 0;
    body.totalAmount = Number((q * p).toFixed(2));
  }

  if (method === 'POST') {
    const item = { ...body, _id: `${resource}-${Date.now()}` };
    db[resource] = [item, ...db[resource]];
    saveDemoStore(db);
    return item;
  }
  if (method === 'PUT' && id) {
    db[resource] = db[resource].map((item) => (item._id === id ? { ...item, ...body } : item));
    saveDemoStore(db);
    return db[resource].find((item) => item._id === id);
  }
  if (method === 'DELETE' && id) {
    db[resource] = db[resource].filter((item) => item._id !== id);
    saveDemoStore(db);
    return { message: 'Record deleted' };
  }

  throw new Error('Unsupported demo operation');
}

export async function apiRequest(path, options = {}) {
  if (localStorage.getItem('sdf_demo') === 'true') {
    return handleDemoRequest(path, options);
  }

  const token = localStorage.getItem('sdf_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}
