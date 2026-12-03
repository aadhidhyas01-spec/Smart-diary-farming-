import { useState } from 'react';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import CrudModule from './components/CrudModule';

const today = () => new Date().toISOString().split('T')[0];

const MODULE_CONFIGS = {
  cattle: {
    title: 'Cattle Management',
    endpoint: '/cattle',
    fields: [
      { name: 'tagId', label: 'Tag ID', required: true, placeholder: 'e.g. COW-101' },
      { name: 'name', label: 'Name', required: true, placeholder: 'e.g. Lakshmi' },
      { name: 'breed', label: 'Breed', required: true, placeholder: 'e.g. Jersey' },
      { name: 'age', label: 'Age (Years)', type: 'number', required: true, defaultValue: 3 },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Female', 'Male'], defaultValue: 'Female' },
      { name: 'status', label: 'Status', type: 'select', options: ['Healthy', 'Under Treatment', 'Dry', 'Sold'], defaultValue: 'Healthy' },
      { name: 'notes', label: 'Notes', placeholder: 'Optional notes' },
    ],
    columns: [
      { key: 'tagId', label: 'Tag ID' },
      { key: 'name', label: 'Name' },
      { key: 'breed', label: 'Breed' },
      { key: 'age', label: 'Age' },
      { key: 'gender', label: 'Gender' },
      {
        key: 'status',
        label: 'Status',
        render: (val) => (
          <span className={`badge ${val === 'Healthy' ? 'badge-success' : 'badge-warning'}`}>
            {val}
          </span>
        ),
      },
    ],
  },
  milk: {
    title: 'Milk Production Tracking',
    endpoint: '/milk',
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true, defaultValue: today() },
      { name: 'cattleTag', label: 'Cattle Tag', required: true, placeholder: 'e.g. COW-101' },
      { name: 'morningLitres', label: 'Morning (L)', type: 'number', required: true, defaultValue: 0 },
      { name: 'eveningLitres', label: 'Evening (L)', type: 'number', required: true, defaultValue: 0 },
      { name: 'notes', label: 'Notes', placeholder: 'Optional notes' },
    ],
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'cattleTag', label: 'Cattle Tag' },
      { key: 'morningLitres', label: 'Morning (L)' },
      { key: 'eveningLitres', label: 'Evening (L)' },
      { key: 'totalLitres', label: 'Total (L)', render: (v) => <strong>{v} L</strong> },
    ],
  },
  health: {
    title: 'Animal Health & Vaccination',
    endpoint: '/health',
    fields: [
      { name: 'cattleTag', label: 'Cattle Tag', required: true, placeholder: 'e.g. COW-101' },
      { name: 'date', label: 'Checkup Date', type: 'date', required: true, defaultValue: today() },
      { name: 'condition', label: 'Condition / Checkup', required: true, placeholder: 'e.g. Routine Vaccination' },
      { name: 'treatment', label: 'Treatment', placeholder: 'e.g. FMD Dose' },
      { name: 'vaccination', label: 'Vaccination', placeholder: 'e.g. FMD Vaccine' },
      { name: 'vetName', label: 'Veterinarian', placeholder: 'Dr. Kumar' },
      { name: 'nextCheckup', label: 'Next Checkup', type: 'date' },
    ],
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'cattleTag', label: 'Cattle Tag' },
      { key: 'condition', label: 'Condition' },
      { key: 'vaccination', label: 'Vaccination' },
      { key: 'vetName', label: 'Vet Name' },
      { key: 'nextCheckup', label: 'Next Checkup' },
    ],
  },
  feeding: {
    title: 'Feeding Management',
    endpoint: '/feeding',
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true, defaultValue: today() },
      { name: 'cattleGroup', label: 'Cattle Group / Tag', required: true, placeholder: 'e.g. Milking Cows' },
      { name: 'feedType', label: 'Feed Type', required: true, placeholder: 'e.g. Green Fodder & Silage' },
      { name: 'quantityKg', label: 'Quantity (Kg)', type: 'number', required: true, defaultValue: 10 },
      { name: 'schedule', label: 'Schedule', type: 'select', options: ['Morning', 'Afternoon', 'Evening', 'Full Day'], defaultValue: 'Morning' },
      { name: 'notes', label: 'Notes', placeholder: 'Optional notes' },
    ],
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'cattleGroup', label: 'Group / Tag' },
      { key: 'feedType', label: 'Feed Type' },
      { key: 'quantityKg', label: 'Quantity (Kg)' },
      { key: 'schedule', label: 'Schedule' },
    ],
  },
  customers: {
    title: 'Customer Management',
    endpoint: '/customers',
    fields: [
      { name: 'name', label: 'Customer Name', required: true, placeholder: 'e.g. Sri Murugan Dairy' },
      { name: 'phone', label: 'Phone Number', required: true, placeholder: '9876543210' },
      { name: 'address', label: 'Address', placeholder: 'City / Street' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'customer@example.com' },
    ],
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'phone', label: 'Phone' },
      { key: 'address', label: 'Address' },
      { key: 'email', label: 'Email' },
    ],
  },
  sales: {
    title: 'Milk Sales & Billing',
    endpoint: '/sales',
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true, defaultValue: today() },
      { name: 'customerName', label: 'Customer Name', required: true, placeholder: 'e.g. Sri Murugan Dairy' },
      { name: 'quantityLitres', label: 'Quantity (L)', type: 'number', required: true, defaultValue: 10 },
      { name: 'pricePerLitre', label: 'Price / Litre (₹)', type: 'number', required: true, defaultValue: 50 },
      { name: 'paymentStatus', label: 'Payment Status', type: 'select', options: ['Paid', 'Pending'], defaultValue: 'Paid' },
    ],
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'customerName', label: 'Customer' },
      { key: 'quantityLitres', label: 'Qty (L)' },
      { key: 'pricePerLitre', label: 'Rate (₹)' },
      { key: 'totalAmount', label: 'Total (₹)', render: (v) => <strong>₹{v}</strong> },
      {
        key: 'paymentStatus',
        label: 'Status',
        render: (val) => (
          <span className={`badge ${val === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
            {val}
          </span>
        ),
      },
    ],
  },
};

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'cattle', label: 'Cattle Management' },
  { id: 'milk', label: 'Milk Production' },
  { id: 'health', label: 'Animal Health' },
  { id: 'feeding', label: 'Feeding Management' },
  { id: 'customers', label: 'Customers' },
  { id: 'sales', label: 'Milk Sales' },
];

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sdf_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogout = () => {
    localStorage.removeItem('sdf_token');
    localStorage.removeItem('sdf_user');
    localStorage.removeItem('sdf_demo');
    setUser(null);
  };

  if (!user) {
    return <AuthPage onLogin={setUser} />;
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          Smart Dairy Farm
          <span>Management System</span>
        </div>

        <ul className="nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <div className="user-info">Signed in as <strong>{user.name}</strong></div>
          <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <Dashboard onNavigate={setActiveTab} />
        ) : (
          <CrudModule {...MODULE_CONFIGS[activeTab]} />
        )}
      </main>
    </div>
  );
}
