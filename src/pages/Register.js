import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.password.length < 6) {
      toast.error('Enter valid details (password min 6 chars)');
      return;
    }
    register(form);
    toast.success('Registration successful');
    navigate('/');
  };

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-3xl font-bold">Register</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input name="name" className="form-control" placeholder="Full Name" value={form.name} onChange={onChange} />
        <input name="email" className="form-control" placeholder="Email" value={form.email} onChange={onChange} />
        <div className="flex gap-2">
          <input
            name="password"
            type={show ? 'text' : 'password'}
            className="form-control"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
          />
          <button type="button" className="btn btn-outline-secondary" onClick={() => setShow((v) => !v)}>
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
        <button className="btn btn-primary w-100">Create Account</button>
      </form>
      <p className="mt-3 text-sm">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}

