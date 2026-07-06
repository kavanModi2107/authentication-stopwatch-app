/**
 * LoadingSpinner
 * --------------
 * A small reusable spinner shown during async operations (login, register,
 * session restoration) so the UI never feels frozen.
 */
const LoadingSpinner = ({ size = 'md', label }) => {
  const sizeMap = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-[3px]',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizeMap[size]} rounded-full border-white/20 border-t-accent-cyan animate-spin`}
        role="status"
        aria-label="Loading"
      />
      {label && <p className="text-sm text-slate-400">{label}</p>}
    </div>
  );
};

export default LoadingSpinner;
