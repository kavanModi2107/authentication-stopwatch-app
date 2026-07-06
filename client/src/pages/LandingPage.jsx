import { Link } from 'react-router-dom';
import { FiClock, FiLock, FiZap, FiArrowRight } from 'react-icons/fi';

/**
 * LandingPage
 * -----------
 * Public homepage. Hero section leads with the product's core promise
 * (precise, private timing), followed by a short feature strip.
 */
const LandingPage = () => {
  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grad-radial-hero pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-medium text-accent-cyan mb-8 animate-fade-up">
            <FiClock size={14} /> Precision timing, just for you
          </div>

          <h1
            className="font-display text-4xl sm:text-6xl font-bold leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            Every second,
            <br />
            <span className="text-transparent bg-clip-text bg-grad-primary">accounted for.</span>
          </h1>

          <p
            className="text-slate-400 text-lg max-w-xl mx-auto mb-10 animate-fade-up"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            A stopwatch that remembers you. Sign up, log in, and your timing
            history follows you — secured behind real authentication, not a
            browser tab.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.3s', opacity: 0 }}
          >
            <Link to="/signup" className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center">
              Get Started <FiArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary w-full sm:w-auto text-center">
              Log In
            </Link>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          {
            icon: <FiClock size={22} />,
            title: 'Millisecond precision',
            desc: 'Drift-free timing built on real timestamps, not fragile counters.',
          },
          {
            icon: <FiLock size={22} />,
            title: 'Secured by JWT',
            desc: 'Passwords hashed with bcrypt. Sessions protected by httpOnly cookies.',
          },
          {
            icon: <FiZap size={22} />,
            title: 'Pick up where you left off',
            desc: 'Pause, resume, and your total usage time is saved to your account.',
          },
        ].map((f, i) => (
          <div
            key={f.title}
            className="glass-card p-6 animate-fade-up"
            style={{ animationDelay: `${0.4 + i * 0.1}s`, opacity: 0 }}
          >
            <div className="w-10 h-10 rounded-lg bg-grad-primary flex items-center justify-center text-base-950 mb-4">
              {f.icon}
            </div>
            <h3 className="font-display font-semibold mb-1.5">{f.title}</h3>
            <p className="text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LandingPage;
