import { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function Dashboard({ onNavigate }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/dashboard')
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="error-msg">{error}</div>;
  if (!data) return <p>Loading dashboard...</p>;

  const { stats, recentMilk, recentSales } = data;

  return (
    <div>
      <div className="page-header">
        <h2>Farm Overview Dashboard</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Cattle</div>
          <div className="value">{stats.totalCattle}</div>
        </div>
        <div className="stat-card">
          <div className="label">Healthy Cattle</div>
          <div className="value">{stats.healthyCattle}</div>
        </div>
        <div className="stat-card">
          <div className="label">Total Milk Recorded</div>
          <div className="value">{stats.totalMilkLitres} L</div>
        </div>
        <div className="stat-card">
          <div className="label">Total Sales Revenue</div>
          <div className="value">₹{stats.totalRevenue}</div>
        </div>
        <div className="stat-card">
          <div className="label">Pending Payments</div>
          <div className="value" style={{ color: 'var(--warning)' }}>
            ₹{stats.pendingPayments}
          </div>
        </div>
        <div className="stat-card">
          <div className="label">Customers</div>
          <div className="value">{stats.customerCount}</div>
        </div>
      </div>

      <div className="card">
        <div className="page-header" style={{ marginBottom: '0.75rem' }}>
          <h3>Recent Milk Production</h3>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('milk')}>
            View All
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Cattle Tag</th>
                <th>Morning (L)</th>
                <th>Evening (L)</th>
                <th>Total (L)</th>
              </tr>
            </thead>
            <tbody>
              {recentMilk.length === 0 ? (
                <tr>
                  <td colSpan="5">No milk production records yet.</td>
                </tr>
              ) : (
                recentMilk.map((r) => (
                  <tr key={r._id}>
                    <td>{r.date}</td>
                    <td>{r.cattleTag}</td>
                    <td>{r.morningLitres}</td>
                    <td>{r.eveningLitres}</td>
                    <td><strong>{r.totalLitres}</strong></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="page-header" style={{ marginBottom: '0.75rem' }}>
          <h3>Recent Milk Sales</h3>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('sales')}>
            View All
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Quantity (L)</th>
                <th>Total (₹)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentSales.length === 0 ? (
                <tr>
                  <td colSpan="5">No sales records yet.</td>
                </tr>
              ) : (
                recentSales.map((s) => (
                  <tr key={s._id}>
                    <td>{s.date}</td>
                    <td>{s.customerName}</td>
                    <td>{s.quantityLitres}</td>
                    <td>₹{s.totalAmount}</td>
                    <td>
                      <span
                        className={`badge ${
                          s.paymentStatus === 'Paid' ? 'badge-success' : 'badge-warning'
                        }`}
                      >
                        {s.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
