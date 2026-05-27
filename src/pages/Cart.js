import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, formatInr, SHIPPING_INR, usdToInr } from '../utils/formatPrice';

export default function Cart() {
  const { items, setQuantity, removeFromCart, totals } = useCart();

  if (!items.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Add products to continue checkout.</p>
        <Link to="/products" className="btn btn-primary mt-4">Shop Now</Link>
      </div>
    );
  }

  return (
    <section>
      <h1 className="mb-6 font-display text-3xl font-bold">Cart</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map(({ id, product, quantity }) => (
            <article key={id} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <img src={product.image} alt={product.title} className="h-20 w-20 object-contain" />
              <div className="flex-1">
                <h3 className="font-semibold">{product.title}</h3>
                <p className="text-primary-600 font-bold">{formatPrice(product.price)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setQuantity(id, quantity - 1)}>-</button>
                  <span>{quantity}</span>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setQuantity(id, quantity + 1)}>+</button>
                  <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => removeFromCart(id)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">Order Summary</h2>
          <div className="mt-4 flex justify-between"><span>Items</span><span>{totals.count}</span></div>
          <div className="mt-2 flex justify-between"><span>Subtotal</span><span>{formatInr(usdToInr(totals.subtotal))}</span></div>
          <div className="mt-2 flex justify-between"><span>Shipping</span><span>{formatInr(SHIPPING_INR)}</span></div>
          <hr className="my-3" />
          <div className="flex justify-between font-bold"><span>Total</span><span>{formatInr(usdToInr(totals.subtotal) + SHIPPING_INR)}</span></div>
          <Link to="/checkout" className="btn btn-primary w-100 mt-4">Proceed to Checkout</Link>
        </aside>
      </div>
    </section>
  );
}

