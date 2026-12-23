import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { user, login } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <p>Logged in as: {user ? user.username : 'nobody'}</p>
      <button
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => login('sani@example23.com', 'Password@0987')}
      >
        Test login
      </button>
    </div>
  );
}