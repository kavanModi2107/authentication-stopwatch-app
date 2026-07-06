import { useAuth } from '../hooks/useAuth';
import Stopwatch from '../components/Stopwatch';
import { formatTime } from '../hooks/useStopwatch';

/**
 * Dashboard
 * ---------
 * The protected home screen for logged-in users. Displays a personalized
 * welcome, the stopwatch itself, and a couple of bonus stat cards
 * (last login time, total accumulated stopwatch usage).
 */
const Dashboard = () => {
  const { user } = useAuth();

  const totalTime = formatTime(user?.totalStopwatchTime || 0);

  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-12">
      <div className="mb-10 animate-fade-up">
        <h1 className="font-display text-3xl font-bold mb-1">
          Welcome, <span className="text-transparent bg-clip-text bg-grad-primary">{user?.fullName}</span>
        </h1>
        <p className="text-slate-400">Your timer picks up right where you left it.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main stopwatch */}
        <div className="lg:col-span-2 flex justify-center">
          <Stopwatch />
        </div>

        {/* Stats sidebar */}
        <div className="flex flex-col gap-4">
          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">Total time tracked</p>
            <p className="font-mono text-2xl font-semibold">
              {totalTime.hours}:{totalTime.minutes}:{totalTime.seconds}
            </p>
          </div>

          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">Last login</p>
            <p className="text-sm font-medium">
              {user?.lastLogin
                ? new Date(user.lastLogin).toLocaleString()
                : 'This is your first login'}
            </p>
          </div>

          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">Account email</p>
            <p className="text-sm font-medium break-all">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
