import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '@features/auth/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login({ username: 'demoUser' }));
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">Task Manager Login</h1>
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
        >
          Login as Demo User
        </button>
        <p className="text-sm text-gray-500 text-center mt-4">
          No password needed — just click and go!
        </p>
      </div>
    </div>
  );
}
