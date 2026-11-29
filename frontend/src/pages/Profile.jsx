import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { FiMail, FiCalendar, FiAward, FiTarget, FiCpu, FiFileText } from 'react-icons/fi';

const ACHIEVEMENTS = [
  { id: 'first-flag', icon: '🏆', title: 'First Flag', desc: 'Submit your first flag' },
  { id: 'on-fire', icon: '🔥', title: 'On Fire', desc: 'Maintain a 7-day streak' },
  { id: 'sharpshooter', icon: '🎯', title: 'Sharpshooter', desc: 'Complete 5 labs' },
  { id: 'diamond', icon: '💎', title: 'Diamond', desc: 'Score 100% on a quiz' },
];
const SKILLS = [
  { name: 'BOLA / IDOR', color: 'cyan' },
  { name: 'Authentication', color: 'purple' },
  { name: 'SSRF', color: 'green' },
  { name: 'Broken Access', color: 'orange' },
  { name: 'Security Misconfig', color: 'pink' },
];
const EMPTY_PROFILE = { fullName: '', username: '', email: '', role: 'STUDENT', createdAt: null, labsCompleted: 0, assignmentsCompleted: 0, accuracy: 0, achievements: [], skills: [] };

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({ ...EMPTY_PROFILE, username: user?.username || '', role: user?.role || 'STUDENT' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    API.get('/profile')
      .then(({ data }) => {
        if (!active) return;
        setProfile({ ...EMPTY_PROFILE, ...data, username: data?.username || user?.username || '', role: data?.role || user?.role || 'STUDENT', achievements: data?.achievements || [], skills: data?.skills || [] });
      })
      .catch((err) => {
        console.error('Could not load profile:', err);
        if (active) setError('Profile details could not be loaded. Please refresh the page.');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.username, user?.role]);

  if (loading) return <div className="loader-screen"><div className="spinner"></div></div>;

  const earnedIds = new Set(profile.achievements.filter((item) => item.earned).map((item) => item.id));
  const achievements = ACHIEVEMENTS.map((item) => ({ ...item, earned: earnedIds.has(item.id) }));
  const skills = SKILLS.map((item) => {
    const saved = profile.skills.find((skill) => skill.name === item.name);
    return { ...item, level: Math.max(0, Math.min(100, Number(saved?.level) || 0)) };
  });
  const joinedDate = profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'Not available';

  return (
    <div className="profile-page">
      {error && <div className="alert error" role="alert">{error}</div>}
      <div className="profile-header glass">
        <div className="profile-bg"></div>
        <div className="profile-content">
          <div className="profile-avatar"><div className="avatar-ring"><div className="avatar-large">{profile.username?.[0]?.toUpperCase() || 'U'}</div></div><span className="online-dot"></span></div>
          <div className="profile-info">
            <h1>{profile.fullName || profile.username}</h1>
            <span className="role-badge">{profile.role}</span>
            <div className="profile-meta">
              <span><FiMail /> {profile.email || 'Email not available'}</span>
              <span><FiCalendar /> Joined {joinedDate}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-stats glass">
        <div className="p-stat"><FiCpu className="stat-icon-cyan" /><div><h3>{profile.labsCompleted}</h3><p>Labs Completed</p></div></div>
        <div className="p-stat"><FiFileText className="stat-icon-purple" /><div><h3>{profile.assignmentsCompleted}</h3><p>Assignments Done</p></div></div>
        <div className="p-stat"><FiTarget className="stat-icon-green" /><div><h3>{profile.accuracy}%</h3><p>Accuracy</p></div></div>
        <div className="p-stat"><FiAward className="stat-icon-orange" /><div><h3>{achievements.filter((item) => item.earned).length}</h3><p>Achievements</p></div></div>
      </div>

      <div className="profile-grid">
        <div className="card glass">
          <div className="card-header"><h3>🏅 Achievements</h3></div>
          <div className="achievements">
            {achievements.map((item) => <div key={item.id} className={`achievement ${item.earned ? 'earned' : 'locked'}`}>
              <div className="achievement-icon">{item.icon}</div><div className="achievement-info"><h4>{item.title}</h4><p>{item.desc}</p></div>{item.earned && <span className="check">✓</span>}
            </div>)}
          </div>
        </div>
        <div className="card glass">
          <div className="card-header"><h3>📊 Skill Progress</h3></div>
          <div className="skills">
            {skills.map((skill) => <div key={skill.name} className="skill">
              <div className="skill-header"><span>{skill.name}</span><span>{skill.level}%</span></div>
              <div className="skill-bar"><div className={`skill-fill fill-${skill.color}`} style={{ width: `${skill.level}%` }}></div></div>
            </div>)}
          </div>
          {profile.labsCompleted === 0 && <p className="page-subtitle" style={{ marginTop: 20 }}>Complete labs to develop your security skills.</p>}
        </div>
      </div>
    </div>
  );
}
