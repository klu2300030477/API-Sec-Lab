import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { FiArrowRight } from 'react-icons/fi';

export default function Theory() {
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    API.get('/theory')
      .then(({ data }) => { if (active) setConcepts(Array.isArray(data) ? data : []); })
      .catch((err) => { console.error('Could not load theory modules:', err); if (active) setError('Theory modules could not be loaded. Please sign in again or check the backend.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const categoryColors = { Authorization: 'cyan', Authentication: 'purple', Availability: 'orange', 'Business Logic': 'green', Injection: 'pink', Configuration: 'yellow', Inventory: 'blue', Integration: 'red' };
  if (loading) return <div className="loader-screen"><div className="spinner"></div></div>;

  return <div className="theory-page">
    <div className="page-header"><div><h1 className="page-title">📚 OWASP API Top 10:2023</h1><p className="page-subtitle">Master the most critical API security risks with in-depth theory and real-world examples.</p></div></div>
    {error && <div className="alert error" role="alert">{error}</div>}
    {concepts.length ? <div className="concept-grid">{concepts.map((concept, index) => {
      const color = categoryColors[concept.category] || 'cyan';
      return <Link to={`/theory/${concept.id}`} key={concept.id} className="concept-card glass" style={{ animationDelay: `${index * 0.05}s` }}>
        <div className={`concept-code code-${color}`}>{concept.code}</div><h3 className="concept-title">{concept.title}</h3><p className="concept-desc">{concept.description}</p>
        <div className="concept-footer"><span className={`category-tag tag-${color}`}>{concept.category}</span><span className="read-more">Read <FiArrowRight /></span></div>
      </Link>;
    })}</div> : !error && <div className="card glass empty-activity"><h3>No theory modules found</h3><p>The backend has not populated theory content yet.</p></div>}
  </div>;
}
