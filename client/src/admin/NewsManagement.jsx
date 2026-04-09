import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { Edit2, Trash2, Plus, Search, Eye, Star, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import './Admin.css';

const categories = ['entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle'];

export default function NewsManagement() {
  const [news, setNews] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm());

  function emptyForm() {
    return {
      title: '', content: '', summary: '', category: 'technology',
      image: '', source: '', sourceUrl: '', isPublished: true, isFeatured: false, tags: '',
    };
  }

  useEffect(() => {
    fetchNews();
  }, [page, categoryFilter]);

  async function fetchNews() {
    setLoading(true);
    try {
      const params = { page, limit: 15, showAll: 'true' };
      if (categoryFilter) params.category = categoryFilter;
      if (searchQuery) params.search = searchQuery;
      const { data } = await API.get('/news', { params });
      setNews(data.news || []);
      setTotal(data.total || 0);
    } catch (err) {
      toast.error('Failed to fetch news');
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchNews();
  };

  const handleEdit = (article) => {
    setForm({
      title: article.title,
      content: article.content,
      summary: article.summary,
      category: article.category,
      image: article.image || '',
      source: article.source || '',
      sourceUrl: article.sourceUrl || '',
      isPublished: article.isPublished,
      isFeatured: article.isFeatured,
      tags: article.tags?.join(', ') || '',
    });
    setEditing(article._id);
    setShowForm(true);
  };

  const handleNew = () => {
    setForm(emptyForm());
    setEditing(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
    };

    try {
      if (editing) {
        await API.put(`/news/${editing}`, payload);
        toast.success('Article updated');
      } else {
        await API.post('/news', payload);
        toast.success('Article created');
      }
      setShowForm(false);
      setEditing(null);
      fetchNews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      await API.delete(`/news/${id}`);
      toast.success('Article deleted');
      fetchNews();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const toggleFeatured = async (article) => {
    try {
      await API.put(`/news/${article._id}`, { isFeatured: !article.isFeatured });
      fetchNews();
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const totalPages = Math.ceil(total / 15);

  return (
    <div className="news-management">
      <div className="page-header">
        <h2>News Management</h2>
        <button className="btn-primary" onClick={handleNew}>
          <Plus size={16} /> New Article
        </button>
      </div>

      <div className="filters-bar">
        <form onSubmit={handleSearch} className="search-form-admin">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
        </select>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="admin-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <h3>{editing ? 'Edit Article' : 'New Article'}</h3>
              <button className="icon-btn" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="article-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Summary</label>
                <input type="text" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Content</label>
                <textarea rows={10} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Image URL</label>
                  <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Source</label>
                  <input type="text" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Tags (comma separated)</label>
                <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
              </div>
              <div className="form-row">
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
                  Published
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
                  Featured
                </label>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn-primary"><Save size={16} /> Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="news-table-wrapper">
        <table className="news-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Source</th>
              <th>Views</th>
              <th>Featured</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {news.map(article => (
              <tr key={article._id}>
                <td className="title-cell">{article.title}</td>
                <td><span className="cat-badge">{article.category}</span></td>
                <td>{article.source || '-'}</td>
                <td>{article.views}</td>
                <td>
                  <button className={`star-btn ${article.isFeatured ? 'active' : ''}`} onClick={() => toggleFeatured(article)}>
                    <Star size={14} />
                  </button>
                </td>
                <td className="date-cell">{new Date(article.createdAt).toLocaleDateString()}</td>
                <td className="actions-cell">
                  <button className="action-btn edit" onClick={() => handleEdit(article)}><Edit2 size={14} /></button>
                  <button className="action-btn delete" onClick={() => handleDelete(article._id)}><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
            {news.length === 0 && (
              <tr><td colSpan={7} className="empty-table">No articles found</td></tr>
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
