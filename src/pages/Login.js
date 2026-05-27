import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please fill email and password');
      return;
    }
    login({ email, name: email.split('@')[0] });
    toast.success('Login successful');
    navigate('/');
  };

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-3xl font-bold">Login</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div className="flex gap-2">
          <input
            type={show ? 'text' : 'password'}
            className="form-control"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" className="btn btn-outline-secondary" onClick={() => setShow((v) => !v)}>
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
        <button className="btn btn-primary w-100">Login</button>
      </form>
      <p className="mt-3 text-sm">
        New user? <Link to="/register">Create account</Link>
      </p>
    </section>
  );
}

