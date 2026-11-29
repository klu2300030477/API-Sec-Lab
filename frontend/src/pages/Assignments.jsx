import { useEffect, useState } from 'react';
import API from '../api/axios';
import { FiClock, FiCheckCircle, FiAlertCircle, FiFileText, FiArrowRight } from 'react-icons/fi';

export default function Assignments() {
  const [filter, setFilter] = useState('all');
  const [assignments, setAssignments] = useState([]);
  const [active, setActive] = useState(null);
  const [details, setDetails] = useState(null);
  const [choice, setChoice] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadAssignments = async () => {
    const { data } = await API.get('/assignments');
    setAssignments(Array.isArray(data) ? data : []);
  };
  useEffect(() => {
    let live = true;
    API.get('/assignments').then(({ data }) => { if (live) setAssignments(Array.isArray(data) ? data : []); })
      .catch((err) => { console.error(err); if (live) setError('Assignments could not be loaded. Check your connection and sign-in status.'); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, []);

  const openAssignment = async (id) => {
    setActive(id); setDetails(null); setChoice(''); setResult(null);
    try { const { data } = await API.get(`/assignments/${id}`); setDetails(data); }
    catch { setError('Could not open this assignment. Please try again.'); }
  };
  const submit = async () => {
    if (!choice) { setResult({ correct: false, message: 'Select an answer first.' }); return; }
    setSubmitting(true);
    try {
      const { data } = await API.post(`/assignments/${active}/submit`, { selectedOption: choice });
      setResult(data); await loadAssignments();
      const refreshed = await API.get(`/assignments/${active}`); setDetails(refreshed.data);
    } catch (err) { setResult({ correct: false, message: err.response?.data?.message || 'Submission failed. Try again.' }); }
    finally { setSubmitting(false); }
  };

  const filtered = filter === 'all' ? assignments : assignments.filter((item) => item.status === filter.toUpperCase());
  const statusIcon = { COMPLETED: <FiCheckCircle />, IN_PROGRESS: <FiClock />, NOT_STARTED: <FiAlertCircle /> };
  if (loading) return <div className="loader-screen"><div className="spinner"></div></div>;
  return <div className="assignments-page">
    <div className="page-header"><div><h1 className="page-title">📝 Assignments</h1><p className="page-subtitle">Knowledge checks for API security. Your submissions are saved to your account.</p></div></div>
    {error && <div className="alert error" role="alert">{error}</div>}
    <div className="filter-bar glass">
      {['all','completed','in_progress','not_started'].map((key) => <button key={key} className={`filter-btn ${filter === key ? 'active' : ''}`} onClick={() => setFilter(key)}>{key === 'all' ? `All (${assignments.length})` : key.replace('_',' ').replace(/^./,c=>c.toUpperCase())}</button>)}
    </div>
    <div className="assignments-list">
      {filtered.map((item) => <div key={item.id} className="assignment-card glass">
        <div className="assignment-icon type-assignment"><FiFileText /></div>
        <div className="assignment-info"><div className="assignment-top"><h3>{item.title}</h3><span className={`badge badge-${(item.status || 'NOT_STARTED').toLowerCase().replaceAll('_','-')}`}>{statusIcon[item.status]} {(item.status || 'NOT_STARTED').replaceAll('_',' ')}</span></div>
          <p>{item.description}</p><div className="assignment-meta"><span className="type-tag">{item.type}</span><span>{item.difficulty}</span><span className="score">Score: {item.score || 0}/{item.maxScore}</span>
            <button className="link" onClick={() => openAssignment(item.id)}>{item.status === 'COMPLETED' ? 'Review' : 'Start assignment'} <FiArrowRight /></button></div>
        </div>
      </div>)}
      {!filtered.length && <div className="card glass empty-activity"><FiFileText /><h3>No assignments in this view</h3><p>Choose another status filter or check back later.</p></div>}
    </div>
    {active && <div className="card glass" style={{ marginTop: 24 }}>
      <div className="card-header"><h3>{details?.title || 'Loading assignment…'}</h3><button className="filter-btn" onClick={() => { setActive(null); setDetails(null); }}>Close</button></div>
      {details && <><p>{details.description}</p><p><strong>{details.question}</strong></p>
        <div style={{ display:'grid', gap:12, marginTop:16 }}>{details.options.map((option,index) => { const key=String.fromCharCode(65+index); return <label key={key} className="action-btn" style={{ cursor:'pointer', border:choice===key?'1px solid var(--accent, #5eead4)':undefined }}><input type="radio" name="assignment-answer" value={key} checked={choice===key} onChange={()=>{setChoice(key);setResult(null);}} disabled={details.submitted && details.score===details.maxScore} /> <strong>{key}.</strong> {option}</label>; })}</div>
        {details.submitted && details.score===details.maxScore ? <div className="flag-result success" style={{marginTop:16}}>✓ Completed — {details.score}/{details.maxScore} points</div> : <button className="btn-primary" style={{marginTop:16}} onClick={submit} disabled={submitting}>{submitting?'Submitting…':'Submit answer'}</button>}
        {result && <div className={`flag-result ${result.correct?'success':'error'}`} style={{marginTop:16}}>{result.message} {result.correct && `(${result.score}/${result.maxScore})`}</div>}
      </>}
    </div>}
  </div>;
}
