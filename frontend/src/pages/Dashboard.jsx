import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { FiCpu, FiFileText, FiAward, FiTrendingUp, FiArrowRight, FiZap } from 'react-icons/fi';

const EMPTY_DASHBOARD = {
  username: '', totalModules: 0, completedModules: 0,
  totalAssignments: 0, submittedAssignments: 0,
  overallScore: 0, streak: 0, recentActivity: []
};

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(EMPTY_DASHBOARD);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get('/dashboard')
      .then(({ data: response }) => {
        if (!active) return;
        setData({ ...EMPTY_DASHBOARD, ...response, username: response?.username || user?.username || '', recentActivity: response?.recentActivity || [] });
        setError('');
      })
      .catch((err) => {
        console.error('Could not load dashboard:', err);
        if (active) {
          setData({ ...EMPTY_DASHBOARD, username: user?.username || '' });
          setError('Progress could not be loaded. Please check your connection and refresh.');
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.username]);

  if (loading) return <div className="loader-screen"><div className="spinner"></div></div>;

  const stats = [
    { icon: <FiCpu />, label: 'Lab Modules', value: `${data.completedModules}/${data.totalModules}`, color: 'cyan', trend: 'Successfully completed labs' },
    { icon: <FiFileText />, label: 'Assignments', value: `${data.submittedAssignments}/${data.totalAssignments}`, color: 'purple', trend: 'Submitted assignments' },
    { icon: <FiAward />, label: 'Overall Score', value: `${data.overallScore}%`, color: 'green', trend: 'Based on completed assessments' },
    { icon: <FiTrendingUp />, label: 'Streak', value: `${data.streak} days`, color: 'orange', trend: data.streak ? 'Keep going!' : 'Start learning today!' },
  ];

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, <span className="gradient-text">{data.username}</span> 👋</h1>
          <p className="page-subtitle">Ready to break some APIs today? Here's your progress overview.</p>
        </div>
        <Link to="/labs" className="btn-primary"><FiZap /> Continue Learning</Link>
      </div>

      {error && <div className="alert error" role="alert">{error}</div>}

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`stat-card glass stat-${stat.color}`} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className={`stat-icon icon-${stat.color}`}>{stat.icon}</div>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <h3 className="stat-value">{stat.value}</h3>
              <span className="stat-trend">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card glass activity-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
            <Link to="/labs" className="link">View all <FiArrowRight /></Link>
          </div>
          <div className="activity-list">
            {data.recentActivity.length ? data.recentActivity.map((act, i) => {
              const status = (act.status || 'COMPLETED').toLowerCase().replaceAll('_', '-');
              return <div key={`${act.moduleName}-${i}`} className="activity-item">
                <div className={`activity-dot status-${status}`}></div>
                <div className="activity-info"><h4>{act.moduleName}</h4><span>{act.date}</span></div>
                <span className={`badge badge-${status}`}>{(act.status || 'COMPLETED').replaceAll('_', ' ')}</span>
              </div>;
            }) : <div className="empty-activity"><p>No activity yet.</p><span>Complete your first lab to see your progress here.</span><Link to="/labs" className="link">Explore Lab Modules <FiArrowRight /></Link></div>}
          </div>
        </div>

        <div className="card glass quick-actions">
          <div className="card-header"><h3>Quick Actions</h3></div>
          <div className="actions-grid">
            <Link to="/theory" className="action-btn"><div className="action-icon cyan">📚</div><div><h4>Theory Concepts</h4><p>OWASP API Top 10</p></div></Link>
            <Link to="/labs" className="action-btn"><div className="action-icon purple">🧪</div><div><h4>Lab Modules</h4><p>Hands-on practice</p></div></Link>
            <Link to="/assignments" className="action-btn"><div className="action-icon green">📝</div><div><h4>Assignments</h4><p>Test your knowledge</p></div></Link>
            <Link to="/profile" className="action-btn"><div className="action-icon orange">👤</div><div><h4>My Profile</h4><p>View achievements</p></div></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
