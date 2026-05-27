import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { formatInr, SHIPPING_INR, usdToInr } from '../utils/formatPrice';

export default function Checkout() {
  const navigate = useNavigate();
  const { totals, items, clearCart } = useCart();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    card: '',
  });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const required = ['name', 'email', 'address', 'city', 'zip', 'card'];
    if (required.some((k) => !form[k].trim())) {
      toast.error('Please fill all checkout fields');
      return;
    }
    clearCart();
    toast.success('Order placed successfully!');
    navigate('/');
  };

  return (
    <section>
      <h1 className="mb-6 font-display text-3xl font-bold">Checkout</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <input className="form-control" name="name" placeholder="Full Name" value={form.name} onChange={onChange} />
          <input className="form-control" name="email" placeholder="Email" value={form.email} onChange={onChange} />
          <input className="form-control" name="address" placeholder="Address" value={form.address} onChange={onChange} />
          <div className="grid gap-3 md:grid-cols-2">
            <input className="form-control" name="city" placeholder="City" value={form.city} onChange={onChange} />
            <input className="form-control" name="zip" placeholder="ZIP Code" value={form.zip} onChange={onChange} />
          </div>
          <input className="form-control" name="card" placeholder="Fake Card Number" value={form.card} onChange={onChange} />
          <button type="submit" className="btn btn-primary mt-2">Place Order</button>
        </form>
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Summary</h2>
          <p className="mt-3 text-sm">{items.length} unique products</p>
          <p className="mt-2">Subtotal: <strong>{formatInr(usdToInr(totals.subtotal))}</strong></p>
          <p>Shipping: <strong>{formatInr(SHIPPING_INR)}</strong></p>
          <hr />
          <p>Total: <strong>{formatInr(usdToInr(totals.subtotal) + SHIPPING_INR)}</strong></p>
        </aside>
      </div>
    </section>
  );
}

