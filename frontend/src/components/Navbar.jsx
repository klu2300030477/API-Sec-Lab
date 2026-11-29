import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiBell, FiSearch } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-search">
        <FiSearch />
        <input type="text" placeholder="Search labs, concepts, assignments..." />
      </div>
      <div className="nav-right">
        <button className="icon-btn"><FiBell /></button>
        <div className="user-chip" onClick={() => navigate('/profile')}>
          <div className="avatar">{user?.username?.[0]?.toUpperCase()}</div>
          <span>{user?.username}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </nav>
  );
}