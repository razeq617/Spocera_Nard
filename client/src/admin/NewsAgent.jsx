import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { Bot, Play, Activity, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import './Admin.css';

export default function NewsAgent() {
  const [status, setStatus] = useState(null);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  async function fetchStatus() {
    try {
      const { data } = await API.get('/agent/status');
      setStatus(data);
    } catch (err) {
      console.error('Failed to fetch agent status:', err);
    }
  }

  const runAgent = async () => {
    setRunning(true);
    setLogs([]);
    try {
      const { data } = await API.post('/agent/run');
      setLogs(data);
      toast.success(`Agent completed: ${data.saved} articles saved`);
      fetchStatus();
    } catch (err) {
      toast.error('Failed to run agent');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="agent-page">
      <div className="page-header">
        <h2>News Agent</h2>
      </div>

      <div className="agent-hero">
        <div className="agent-hero-icon">
          <Bot size={40} />
        </div>
        <h3>Spocera Nard News Aggregation Agent</h3>
        <p>This agent automatically fetches news from external APIs (NewsAPI, GNews, Mediastack), rewrites them using AI, and publishes them on your website.</p>
        <p className="agent-schedule">Scheduled to run every 2 hours automatically.</p>
        <button className="btn-primary agent-run-btn" onClick={runAgent} disabled={running || status?.isRunning}>
          <Play size={16} />
          {running || status?.isRunning ? 'Agent Running...' : 'Run Agent Now'}
        </button>
      </div>

      {status && (
        <div className="agent-status-panel">
          <div className="status-row">
            <span className="status-label">Status</span>
            <span className={`status-badge ${status.isRunning ? 'running' : 'idle'}`}>
              <Activity size={12} />
              {status.isRunning ? 'Running' : 'Idle'}
            </span>
          </div>
          <div className="status-row">
            <span className="status-label">Last Run</span>
            <span>{status.lastRun ? new Date(status.lastRun).toLocaleString() : 'Never'}</span>
          </div>
        </div>
      )}

      {logs && Object.keys(logs).length > 0 && (
        <div className="agent-results">
          <h3>Last Run Results</h3>
          <div className="results-grid">
            <div className="result-card">
              <CheckCircle size={20} className="result-icon success" />
              <div>
                <p className="result-value">{logs.fetched}</p>
                <p className="result-label">Articles Fetched</p>
              </div>
            </div>
            <div className="result-card">
              <CheckCircle size={20} className="result-icon info" />
              <div>
                <p className="result-value">{logs.rewritten}</p>
                <p className="result-label">Articles Rewritten</p>
              </div>
            </div>
            <div className="result-card">
              <CheckCircle size={20} className="result-icon success" />
              <div>
                <p className="result-value">{logs.saved}</p>
                <p className="result-label">Articles Saved</p>
              </div>
            </div>
            <div className="result-card">
              <AlertCircle size={20} className="result-icon error" />
              <div>
                <p className="result-value">{logs.errors?.length || 0}</p>
                <p className="result-label">Errors</p>
              </div>
            </div>
          </div>
          {logs.errors?.length > 0 && (
            <div className="error-list">
              <h4>Errors</h4>
              {logs.errors.map((err, i) => (
                <div key={i} className="error-item">
                  {err.category && <span className="cat-badge">{err.category}</span>}
                  {err.article && <span className="error-article">{err.article}</span>}
                  <span className="error-msg">{err.error}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
