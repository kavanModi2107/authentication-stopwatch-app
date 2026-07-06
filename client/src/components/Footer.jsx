/**
 * Footer
 * ------
 * Simple, unobtrusive footer shown on every page.
 */
const Footer = () => {
  return (
    <footer className="border-t border-white/5 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} ChronoAuth. Built with the MERN stack.</p>
        <p>Precision timing, secured.</p>
      </div>
    </footer>
  );
};

export default Footer;
