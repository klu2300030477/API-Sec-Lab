import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';

import {
  FiArrowLeft,
  FiZap,
  FiLock,
  FiCopy,
  FiCheck,
  FiInfo,
} from 'react-icons/fi';

export default function LabDetail() {
  const { id } = useParams();

  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [flag, setFlag] = useState('');
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [copiedEndpoint, setCopiedEndpoint] = useState('');

  // Fetch lab details from the authenticated backend. Never substitute demo content.
  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get(`/labs/${id}`)
      .then(({ data }) => { if (active) setModule(data); })
      .catch((error) => {
        console.error('Could not load lab:', error);
        if (active) setLoadError('This lab could not be loaded. Please sign in again or check the backend.');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  // Submit flag
  const submitFlag = async () => {
    if (!flag.trim()) {
      setResult({
        correct: false,
        message: 'Please enter a flag before submitting.',
      });
      return;
    }

    try {
      const res = await API.post('/labs/submit-flag', {
        labModuleId: Number(id),
        flag: flag.trim(),
      });

      setResult(res.data);
      if (res.data?.correct) setModule((current) => ({ ...current, completed: true }));
    } catch (error) {
      setResult({
        correct: false,
        message: error.response?.data?.message || 'Flag submission failed. Please check your connection and try again.',
      });
    }
  };

  // Copy endpoint
  const copyEndpoint = async (endpoint, type) => {
    try {
      await navigator.clipboard.writeText(endpoint);
      setCopiedEndpoint(type);

      setTimeout(() => {
        setCopiedEndpoint('');
      }, 2000);
    } catch {
      alert('Unable to copy. Please copy the endpoint manually.');
    }
  };

  // Handle hints from array or JSON string
  const getHints = () => {
    if (!module?.hints) {
      return [];
    }

    if (Array.isArray(module.hints)) {
      return module.hints;
    }

    try {
      const parsedHints = JSON.parse(module.hints);
      return Array.isArray(parsedHints) ? parsedHints : [];
    } catch {
      return [];
    }
  };

  const hints = getHints();

  // Loading screen
  if (loading) {
    return <div className="loader-screen"><div className="spinner"></div></div>;
  }

  if (loadError || !module) {
    return (
      <div className="lab-detail-page">
        <Link to="/labs" className="back-link"><FiArrowLeft /> Back to Labs</Link>
        <div className="card glass"><p>{loadError || 'Lab module not found.'}</p></div>
      </div>
    );
  }

  return (
    <div className="lab-detail-page">

      {/* Back navigation */}
      <Link to="/labs" className="back-link">
        <FiArrowLeft />
        Back to Labs
      </Link>

      {/* Lab information */}
      <div className="lab-hero glass">

        <div
          className={`lab-difficulty diff-${(
            module.difficulty || 'easy'
          ).toLowerCase()}`}
        >
          {module.difficulty || 'EASY'}
        </div>

        <h1>{module.title}</h1>
        {module.completed && <div className="flag-result success">✓ You have completed this lab. Your progress is saved to your account.</div>}

        <p>{module.description}</p>

      </div>

      {/* Endpoint comparison */}
      <div className="lab-grid">

        {/* Vulnerable endpoint */}
        <div className="card glass endpoint-card vulnerable">

          <div className="endpoint-header">
            <FiZap className="endpoint-icon" />
            <h3>Vulnerable Endpoint</h3>
          </div>

          <div className="endpoint-url">

            <code>{module.vulnerableEndpoint}</code>

            <button
              className="copy-btn"
              onClick={() =>
                copyEndpoint(
                  module.vulnerableEndpoint,
                  'vulnerable'
                )
              }
              title="Copy vulnerable endpoint"
            >
              {copiedEndpoint === 'vulnerable' ? (
                <FiCheck />
              ) : (
                <FiCopy />
              )}
            </button>

          </div>

          <p className="endpoint-note">
            ⚠️ This endpoint has security flaws. Use it to learn
            the vulnerability.
          </p>

        </div>

        {/* Hardened endpoint */}
        <div className="card glass endpoint-card hardened">

          <div className="endpoint-header">
            <FiLock className="endpoint-icon" />
            <h3>Hardened Twin</h3>
          </div>

          <div className="endpoint-url">

            <code>{module.hardenedEndpoint}</code>

            <button
              className="copy-btn"
              onClick={() =>
                copyEndpoint(
                  module.hardenedEndpoint,
                  'hardened'
                )
              }
              title="Copy hardened endpoint"
            >
              {copiedEndpoint === 'hardened' ? (
                <FiCheck />
              ) : (
                <FiCopy />
              )}
            </button>

          </div>

          <p className="endpoint-note">
            ✅ This is the secure version. Compare behavior
            and code.
          </p>

        </div>

      </div>

      {/* Hints section */}
      <div className="card glass hints-card">

        <button
          className="hints-toggle"
          onClick={() => setShowHints(!showHints)}
        >
          <FiInfo />
          {showHints ? 'Hide Hints' : 'Show Hints'}
        </button>

        {showHints && (

          <ul className="hints-list">

            {hints.map((hint, index) => (

              <li key={index}>
                <span className="hint-num">
                  {index + 1}
                </span>

                {hint}
              </li>

            ))}

          </ul>

        )}

      </div>

      {/* Flag submission section */}
      <div className="card glass flag-card">

        <h3>🏁 Submit Flag</h3>

        <p>
          Found the vulnerability? Submit the flag to complete
          the lab.
        </p>

        <div className="flag-input-group">

          <input
            type="text"
            placeholder="FLAG{...}"
            value={flag}
            onChange={(e) => {
              setFlag(e.target.value);
              setResult(null);
            }}
            className="flag-input"
          />

          <button
            className="btn-primary"
            onClick={submitFlag}
          >
            Submit
          </button>

        </div>

        {result && (

          <div
            className={`flag-result ${
              result.correct ? 'success' : 'error'
            }`}
          >
            {result.correct ? '🎉 ' : '❌ '}

            {result.message}

          </div>

        )}

      </div>

    </div>
  );
}
