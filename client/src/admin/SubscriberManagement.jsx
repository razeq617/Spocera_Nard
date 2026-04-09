import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { Trash2, Mail, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import './Admin.css';

export default function SubscriberManagement() {
  const [subscribers, setSubscribers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscribers();
  }, [page]);

  async function fetchSubscribers() {
    setLoading(true);
    try {
      const { data } = await API.get('/subscribers', { params: { page, limit: 20 } });
      setSubscribers(data.subscribers);
      setTotal(data.total);
    } catch (err) {
      toast.error('Failed to fetch subscribers');
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this subscriber?')) return;
    try {
      await API.delete(`/subscribers/${id}`);
      toast.success('Subscriber removed');
      fetchSubscribers();
    } catch (err) {
      toast.error('Failed to remove');
    }
  };

  const totalPages = Math.ceil(total / 20);

  return (
    <div className="subscribers-page">
      <div className="page-header">
        <h2>Subscribers</h2>
        <span className="total-badge"><Users size={16} /> {total} total</span>
      </div>

      <div className="news-table-wrapper">
        <table className="news-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Categories</th>
              <th>Status</th>
              <th>Subscribed</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map(sub => (
              <tr key={sub._id}>
                <td><Mail size={14} /> {sub.email}</td>
                <td>
                  <div className="cat-list">
                    {sub.categories?.map(c => <span key={c} className="cat-badge">{c}</span>)}
                    {(!sub.categories || sub.categories.length === 0) && <span className="text-muted">All</span>}
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${sub.isActive ? 'active' : 'inactive'}`}>
                    {sub.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="date-cell">{new Date(sub.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className="action-btn delete" onClick={() => handleDelete(sub._id)}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
            {subscribers.length === 0 && (
              <tr><td colSpan={5} className="empty-table">No subscribers yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button>
          <span className="page-info">{page} / {totalPages}</span>
          <button className="page-btn" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
