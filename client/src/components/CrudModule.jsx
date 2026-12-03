import { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function CrudModule({ title, endpoint, fields, columns }) {
  const emptyForm = fields.reduce((acc, f) => {
    acc[f.name] = f.defaultValue ?? '';
    return acc;
  }, {});

  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await apiRequest(endpoint);
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setForm(emptyForm);
    setEditingId(null);
    setSearch('');
    setError('');
    loadItems();
  }, [endpoint]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await apiRequest(`${endpoint}/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
      } else {
        await apiRequest(endpoint, {
          method: 'POST',
          body: JSON.stringify(form),
        });
      }
      setForm(emptyForm);
      setEditingId(null);
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    const nextForm = {};
    fields.forEach((f) => {
      nextForm[f.name] = item[f.name] ?? f.defaultValue ?? '';
    });
    setForm(nextForm);
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await apiRequest(`${endpoint}/${id}`, { method: 'DELETE' });
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const filtered = items.filter((item) =>
    columns.some((col) =>
      String(item[col.key] ?? '')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  return (
    <div>
      <div className="page-header">
        <h2>{title}</h2>
      </div>

      {error && <div className="error-msg">{error}</div>}

      <div className="card">
        <h3>{editingId ? 'Edit Record' : 'Add New Record'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map((f) => (
              <div className="form-group" key={f.name}>
                <label>{f.label}</label>
                {f.type === 'select' ? (
                  <select
                    value={form[f.name]}
                    required={f.required}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  >
                    {f.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={f.type || 'text'}
                    step={f.type === 'number' ? 'any' : undefined}
                    required={f.required}
                    value={form[f.name]}
                    placeholder={f.placeholder || ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  />
                )}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Record' : 'Save Record'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search records..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Showing {filtered.length} of {items.length} records
          </span>
        </div>

        <div className="table-wrap">
          {loading ? (
            <p>Loading records...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + 1}>No records found.</td>
                  </tr>
                ) : (
                  filtered.map((item) => (
                    <tr key={item._id}>
                      {columns.map((col) => (
                        <td key={col.key}>
                          {col.render ? col.render(item[col.key], item) : item[col.key]}
                        </td>
                      ))}
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
