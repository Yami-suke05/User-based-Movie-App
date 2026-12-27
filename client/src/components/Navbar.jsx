import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="flex gap-4 items-center p-4 border-b">
      <Link to="/">Dashboard</Link>
      <Link to="/search">Search</Link>
      <span className="ml-auto">{user.username}</span>
      <button onClick={handleLogout} className="px-3 py-1 border rounded">
        Logout
      </button>
    </nav>
  );
}