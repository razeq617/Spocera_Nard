import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { Newspaper, Users, Eye, Bot, Activity, RefreshCw } from 'lucide-react';
import './Admin.css';

export default function Dashboard() {
  const [stats, setStats] = useState({ articles: 0, subscribers: 0, views: 0 });
  const [agentStatus, setAgentStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [statsRes, subRes, agentRes] = await Promise.all([
          API.get('/news/stats'),
          API.get('/subscribers?limit=1'),
          API.get('/agent/status'),
        ]);
        setStats({
          articles: statsRes.data.totalArticles || 0,
          subscribers: subRes.data.total || 0,
          views: statsRes.data.totalViews || 0,
        });
        setAgentStatus(agentRes.data);
      } catch (err) {
        console.error('Failed to load dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Articles', value: stats.articles, icon: Newspaper, color: '#3b82f6' },
    { label: 'Subscribers', value: stats.subscribers, icon: Users, color: '#10b981' },
    { label: 'Total Views', value: stats.views, icon: Eye, color: '#f59e0b' },
    { label: 'Agent Status', value: agentStatus?.isRunning ? 'Running' : 'Idle', icon: Bot, color: '#e63946' },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h2>Dashboard</h2>
      </div>

      <div className="stat-grid">
        {statCards.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `${stat.color}18`, color: stat.color }}>
              <stat.icon size={22} />
            </div>
            <div className="stat-info">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {agentStatus && (
        <div className="agent-status-card">
          <div className="agent-status-header">
            <Bot size={20} />
            <h3>News Agent Status</h3>
          </div>
          <div className="agent-status-body">
            <div className="agent-info">
              <span className={`status-badge ${agentStatus.isRunning ? 'running' : 'idle'}`}>
                <Activity size={12} />
                {agentStatus.isRunning ? 'Running' : 'Idle'}
              </span>
              {agentStatus.lastRun && (
                <p>Last run: {new Date(agentStatus.lastRun).toLocaleString()}</p>
              )}
            </div>
            {agentStatus.lastResults && (
              <div className="agent-results">
                <div className="result-item">
                  <span>Fetched</span>
                  <strong>{agentStatus.lastResults.fetched}</strong>
                </div>
                <div className="result-item">
                  <span>Rewritten</span>
                  <strong>{agentStatus.lastResults.rewritten}</strong>
                </div>
                <div className="result-item">
                  <span>Saved</span>
                  <strong>{agentStatus.lastResults.saved}</strong>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
