import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Button from './Button';

function Navbar() {
  const navClass = ({ isActive }) =>
    [
      'text-sm font-semibold transition-colors',
      isActive
        ? 'text-slate-700 dark:text-slate-100'
        : 'text-zinc-400 hover:text-slate-600 dark:text-zinc-400 dark:hover:text-zinc-200',
    ].join(' ');

  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <header className="mx-auto w-[min(1160px,94vw)] rounded-2xl border border-zinc-200/80 bg-white/90 px-5 py-4 backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-900/80">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="m-0 text-[2rem] font-black tracking-[0.04em] text-slate-700 dark:text-zinc-100">
          Art Tongan<span className="text-violet-600">.</span>
        </p>

        <nav className="flex flex-wrap items-center gap-x-7 gap-y-2">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/projects" className={navClass}>Portfolio</NavLink>
          <NavLink to="/achievements" className={navClass}>Blog</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-600 transition hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12Zm0-16a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 18a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1Zm10-9a1 1 0 0 1-1 1h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 1 1ZM5 12a1 1 0 0 1-1 1H3a1 1 0 1 1 0-2h1a1 1 0 0 1 1 1Zm12.66 6.24a1 1 0 0 1 1.42 0l.7.7a1 1 0 1 1-1.42 1.42l-.7-.7a1 1 0 0 1 0-1.42ZM5.62 6.2a1 1 0 0 1 1.42 0l.7.7A1 1 0 1 1 6.32 8.3l-.7-.69a1 1 0 0 1 0-1.42Zm14.16 0a1 1 0 0 1 0 1.42l-.7.7a1 1 0 0 1-1.42-1.42l.7-.7a1 1 0 0 1 1.42 0ZM7.74 17.54a1 1 0 0 1 0 1.42l-.7.7a1 1 0 0 1-1.42-1.42l.7-.7a1 1 0 0 1 1.42 0Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M21.75 15.5A9.75 9.75 0 1 1 12.5 2.25a.75.75 0 0 1 .68 1.06 8.25 8.25 0 0 0 7.51 11.18.75.75 0 0 1 1.06.69Z" />
              </svg>
            )}
          </button>
          <Button variant="talk" onClick={() => navigate('/admin')}>
            Admin Control
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
