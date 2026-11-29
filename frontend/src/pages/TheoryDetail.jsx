import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import { FiArrowLeft, FiBookOpen, FiCpu } from 'react-icons/fi';

export default function TheoryDetail() {
  const { id } = useParams();
  const [concept, setConcept] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get(`/theory/${id}`)
      .then(({ data }) => { if (active) setConcept(data); })
      .catch((err) => { console.error('Could not load theory detail:', err); if (active) setError('This theory module could not be loaded.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="loader-screen"><div className="spinner"></div></div>;
  if (error || !concept) return <div className="theory-detail-page"><Link to="/theory" className="back-link"><FiArrowLeft /> Back to Concepts</Link><div className="card glass"><p>{error || 'Theory module not found.'}</p></div></div>;

  return <div className="theory-detail-page">
    <Link to="/theory" className="back-link"><FiArrowLeft /> Back to Concepts</Link>
    <div className="theory-hero glass"><div className="theory-code">{concept.code}</div><h1>{concept.title}</h1><span className="theory-category">{concept.category}</span></div>
    <div className="theory-content glass"><div className="content-body" dangerouslySetInnerHTML={{ __html: concept.content || '<p>Content is not available for this module yet.</p>' }} /></div>
    <div className="theory-actions"><Link to="/labs" className="btn-primary"><FiCpu /> Try Related Lab</Link><Link to="/theory" className="btn-secondary"><FiBookOpen /> More Concepts</Link></div>
  </div>;
}
