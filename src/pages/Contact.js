import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please complete all fields');
      return;
    }
    toast.success('Message sent successfully');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-3xl font-bold">Contact Us</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input name="name" className="form-control" placeholder="Your Name" value={form.name} onChange={onChange} />
        <input name="email" className="form-control" placeholder="Email" value={form.email} onChange={onChange} />
        <textarea name="message" rows="5" className="form-control" placeholder="Message" value={form.message} onChange={onChange} />
        <button className="btn btn-primary">Send Message</button>
      </form>
    </section>
  );
}

