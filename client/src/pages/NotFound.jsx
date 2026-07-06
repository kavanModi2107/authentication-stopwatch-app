import { Link } from 'react-router-dom';
import { FiClock, FiHome } from 'react-icons/fi';

/**
 * NotFound
 * --------
 * Shown for any unmatched route. Keeps the same visual language as the
 * rest of the app rather than a jarring blank browser error page.
 */
const NotFound = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
      <FiClock size={48} className="text-accent-cyan mb-6 opacity-60" />
      <h1 className="font-display text-5xl font-bold mb-3">404</h1>
      <p className="text-slate-400 mb-8 max-w-sm">
        Time's up on this page — it doesn't exist, or it moved somewhere else.
      </p>
      <Link to="/" className="btn-primary flex items-center gap-2">
        <FiHome size={18} /> Back to home
      </Link>
    </div>
  );
};

export default NotFound;
