import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { Plus, Edit2, Trash2, X, Save, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import './Admin.css';

const categories = ['global', 'entertainment', 'technology', 'business', 'politics', 'sports', 'lifestyle'];
const tones = ['professional', 'formal', 'casual', 'engaging'];

export default function RewritingRules() {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm());

  function emptyForm() {
    return {
      name: '', category: 'global', tone: 'professional', instructions: '',
      isActive: true, priority: 0, maxLength: 0, addDisclaimer: false, disclaimerText: '',
    };
  }

  useEffect(() => {
    fetchRules();
  }, []);

  async function fetchRules() {
    setLoading(true);
    try {
      const { data } = await API.get('/rewriting-rules');
      setRules(data);
    } catch (err) {
      toast.error('Failed to fetch rules');
    } finally {
      setLoading(false);
    }
  }

  const handleEdit = (rule) => {
    setForm({
      name: rule.name,
      category: rule.category,
      tone: rule.tone,
      instructions: rule.instructions,
      isActive: rule.isActive,
      priority: rule.priority,
      maxLength: rule.maxLength,
      addDisclaimer: rule.addDisclaimer,
      disclaimerText: rule.disclaimerText || '',
    });
    setEditing(rule._id);
    setShowForm(true);
  };

  const handleNew = () => {
    setForm(emptyForm());
    setEditing(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/rewriting-rules/${editing}`, form);
        toast.success('Rule updated');
      } else {
        await API.post('/rewriting-rules', form);
        toast.success('Rule created');
      }
      setShowForm(false);
      setEditing(null);
      fetchRules();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save rule');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this rule?')) return;
    try {
      await API.delete(`/rewriting-rules/${id}`);
      toast.success('Rule deleted');
      fetchRules();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const toggleActive = async (rule) => {
    try {
      await API.put(`/rewriting-rules/${rule._id}`, { isActive: !rule.isActive });
      fetchRules();
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  return (
    <div className="rules-page">
      <div className="page-header">
        <h2>AI Rewriting Rules</h2>
        <button className="btn-primary" onClick={handleNew}>
          <Plus size={16} /> New Rule
        </button>
      </div>

      <p className="page-description">
        Configure how the AI agent rewrites news articles for each category. Rules define tone, instructions, and formatting preferences.
      </p>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="admin-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <h3>{editing ? 'Edit Rule' : 'New Rule'}</h3>
              <button className="icon-btn" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="article-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Rule Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Tone</label>
                  <select value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })}>
                    {tones.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Priority (higher = more important)</label>
                  <input type="number" value={form.priority} onChange={(e) => setForm({ ...form, priority: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
              <div className="form-group">
                <label>Instructions for AI</label>
                <textarea rows={4} value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} placeholder="Tell the AI how to rewrite articles in this category..." required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Max Content Length (0 = unlimited)</label>
                  <input type="number" value={form.maxLength} onChange={(e) => setForm({ ...form, maxLength: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
              <div className="form-row">
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                  Active
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.addDisclaimer} onChange={(e) => setForm({ ...form, addDisclaimer: e.target.checked })} />
                  Add Disclaimer
                </label>
              </div>
              {form.addDisclaimer && (
                <div className="form-group">
                  <label>Disclaimer Text</label>
                  <input type="text" value={form.disclaimerText} onChange={(e) => setForm({ ...form, disclaimerText: e.target.value })} />
                </div>
              )}
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn-primary"><Save size={16} /> Save Rule</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="rules-grid">
        {rules.map(rule => (
          <div key={rule._id} className={`rule-card ${!rule.isActive ? 'inactive' : ''}`}>
            <div className="rule-card-header">
              <div>
                <h4>{rule.name}</h4>
                <div className="rule-meta">
                  <span className="cat-badge">{rule.category}</span>
                  <span className="tone-badge">{rule.tone}</span>
                  <span className={`status-dot ${rule.isActive ? 'active' : 'inactive'}`}></span>
                </div>
              </div>
              <div className="rule-actions">
                <button className="toggle-btn" onClick={() => toggleActive(rule)} title={rule.isActive ? 'Disable' : 'Enable'}>
                  {rule.isActive ? <ToggleRight size={22} className="toggle-on" /> : <ToggleLeft size={22} className="toggle-off" />}
                </button>
                <button className="action-btn edit" onClick={() => handleEdit(rule)}><Edit2 size={14} /></button>
                <button className="action-btn delete" onClick={() => handleDelete(rule._id)}><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="rule-instructions">{rule.instructions}</p>
            {rule.addDisclaimer && <p className="rule-disclaimer">Disclaimer: {rule.disclaimerText}</p>}
          </div>
        ))}
        {rules.length === 0 && !loading && (
          <div className="empty-state">No rewriting rules found. Create one to get started.</div>
        )}
      </div>
    </div>
  );
}
