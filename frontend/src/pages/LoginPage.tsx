import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { saveAuthToken } from '../lib/auth';

type LocationState = {
  from?: {
    pathname: string;
  };
};

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as LocationState)?.from?.pathname || '/dashboard';

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/login', { email, password });
      const token = response.data.accessToken;
      saveAuthToken(token);
      navigate(fromPath, { replace: true });
    } catch (err) {
      setError('Login failed. Check your email and password.');
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">Login</h1>
      <p className="mt-2 text-sm text-slate-600">Access your AWAAZ AI account.</p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-400"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-400"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button className="w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700" type="submit">
          Sign In
        </button>
        <div className="mt-6 space-y-3">
  <button
    type="button"
    className="w-full rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-50"
    onClick={() => window.location.href = "http://localhost:8080/oauth2/authorization/google"}
  >
    Continue with Google
  </button>

  <button
    type="button"
    className="w-full rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-50"
    onClick={() => window.location.href = "http://localhost:8080/oauth2/authorization/github"}
  >
    Continue with GitHub
  </button>
</div>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        New here? <Link to="/signup" className="font-semibold text-slate-900">Create account</Link>
      </p>
      <p className="mt-2 text-center text-sm text-slate-600">
        Forgot your password? <Link to="/forgot-password" className="font-semibold text-slate-900">Reset it</Link>
      </p>
    </div>
  );
}
