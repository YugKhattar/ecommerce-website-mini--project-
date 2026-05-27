import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

/** Visual star row for product ratings (FakeStore uses rate.count + rate) */
export default function StarRating({ value = 0, count, className = '' }) {
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className={`flex flex-wrap items-center gap-1 text-amber-400 ${className}`}>
      <span className="flex items-center gap-0.5">
        {Array.from({ length: full }).map((_, i) => (
          <FaStar key={`f-${i}`} />
        ))}
        {hasHalf && <FaStarHalfAlt />}
        {Array.from({ length: empty }).map((_, i) => (
          <FaRegStar key={`e-${i}`} className="text-slate-300 dark:text-slate-600" />
        ))}
      </span>
      {typeof count === 'number' && (
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          ({count})
        </span>
      )}
    </div>
  );
}
