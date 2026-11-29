import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { FiZap, FiLock, FiArrowRight } from 'react-icons/fi';

export default function LabModules() {
  const [modules, setModules] = useState([]);
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    API.get('/labs')
      .then(({ data }) => { if (active) setModules(Array.isArray(data) ? data : []); })
      .catch((err) => { console.error('Could not load labs:', err); if (active) setError('Lab modules could not be loaded. Please sign in again or check the backend.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = difficulty === 'all' ? modules : modules.filter((item) => item.difficulty === difficulty.toUpperCase());
  if (loading) return <div className="loader-screen"><div className="spinner"></div></div>;

  return <div className="labs-page">
    <div className="page-header"><div><h1 className="page-title">🧪 Lab Modules</h1><p className="page-subtitle">Hands-on challenges with vulnerable APIs and hardened twins for comparison.</p></div></div>
    {error && <div className="alert error" role="alert">{error}</div>}
    <div className="filter-bar glass">
      <button className={`filter-btn ${difficulty === 'all' ? 'active' : ''}`} onClick={() => setDifficulty('all')}>All Labs</button>
      <button className={`filter-btn ${difficulty === 'easy' ? 'active' : ''}`} onClick={() => setDifficulty('easy')}>🟢 Easy</button>
      <button className={`filter-btn ${difficulty === 'medium' ? 'active' : ''}`} onClick={() => setDifficulty('medium')}>🟡 Medium</button>
      <button className={`filter-btn ${difficulty === 'hard' ? 'active' : ''}`} onClick={() => setDifficulty('hard')}>🔴 Hard</button>
    </div>
    {filtered.length ? <div className="labs-grid">{filtered.map((item, index) => <Link to={`/labs/${item.id}`} key={item.id} className="lab-card glass" style={{ animationDelay: `${index * 0.08}s` }}>
      <div className={`lab-difficulty diff-${(item.difficulty || 'easy').toLowerCase()}`}>{item.difficulty}</div>{item.completed && <span className="badge badge-completed">✓ Completed</span>}<h3 className="lab-title">{item.title}</h3><p className="lab-desc">{item.description}</p>
      <div className="lab-endpoint"><FiZap className="endpoint-icon" /><code>{item.vulnerableEndpoint}</code></div>
      <div className="lab-footer"><span className="twin-badge"><FiLock /> Hardened Twin</span><span className="start-btn">Start <FiArrowRight /></span></div>
    </Link>)}</div> : !error && <div className="card glass empty-activity"><h3>No lab modules available</h3><p>The backend has not populated lab content yet.</p></div>}
  </div>;
}
