function Button({ children, type = 'button', variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 disabled:cursor-not-allowed disabled:opacity-70';

  const variants = {
    primary: 'bg-violet-600 text-white shadow-sm hover:bg-violet-700',
    dark: 'min-w-[190px] bg-slate-700 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 max-sm:min-w-[150px] dark:bg-slate-600 dark:hover:bg-slate-500',
    outline: 'min-w-[190px] border border-violet-300 bg-white text-violet-700 hover:bg-violet-50 max-sm:min-w-[150px] dark:border-violet-500/50 dark:bg-slate-900 dark:text-violet-300 dark:hover:bg-slate-800',
    talk: 'rounded-md bg-violet-600 px-6 text-white shadow-sm hover:bg-violet-700',
    danger: 'bg-red-500 text-white shadow-sm hover:bg-red-600',
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;