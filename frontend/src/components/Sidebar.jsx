import { NavLink, useLocation } from 'react-router-dom';
import { FiGrid, FiUser, FiBook, FiFileText, FiCpu, FiShield } from 'react-icons/fi';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: '/dashboard', icon: <FiGrid />, label: 'Dashboard' },
    { to: '/profile', icon: <FiUser />, label: 'Profile' },
    { to: '/theory', icon: <FiBook />, label: 'Theory Concepts' },
    { to: '/assignments', icon: <FiFileText />, label: 'Assignments' },
    { to: '/labs', icon: <FiCpu />, label: 'Lab Modules' },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon"><FiShield /></div>
        <div className="logo-text">
          <h2>API-SecLab</h2>
          <span>v1.0.0</span>
        </div>
      </div>

      <nav className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{link.icon}</span>
            <span className="nav-label">{link.label}</span>
            {location.pathname === link.to && <span className="active-indicator"></span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="pro-card">
          <div className="pro-badge">🎯 OWASP Top 10</div>
          <p>Master API security with hands-on labs</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '65%' }}></div>
          </div>
          <small>65% complete</small>
        </div>
      </div>
    </aside>
  );
}