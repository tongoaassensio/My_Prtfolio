function Footer() {
  const iconClass = 'h-5 w-5';

  const socialLinks = [
    {
      label: 'GitHub',
      href: 'https://github.com/tongoaassensio',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.76c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.88 1.56 2.32 1.1 2.88.84.09-.66.35-1.1.63-1.35-2.22-.26-4.56-1.15-4.56-5.1 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.04A9.35 9.35 0 0 1 12 6.9c.85 0 1.71.12 2.51.36 1.9-1.32 2.74-1.04 2.74-1.04.56 1.4.22 2.44.11 2.7.64.7 1.03 1.62 1.03 2.74 0 3.96-2.35 4.83-4.59 5.08.36.32.68.95.68 1.92v2.84c0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: 'https://web.facebook.com/art.tongan',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M13.5 21v-7h2.4l.36-2.9H13.5V9.25c0-.84.23-1.42 1.44-1.42h1.54V5.24c-.27-.03-1.18-.11-2.24-.11-2.21 0-3.72 1.4-3.72 3.96v2.01H8v2.9h2.52v7h2.98Z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/your-profile',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
          <path d="M6.94 8.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM5.5 10h2.9v8.5H5.5V10Zm4.6 0h2.78v1.16h.04c.39-.74 1.34-1.52 2.75-1.52 2.95 0 3.49 1.97 3.49 4.53v4.33h-2.9v-3.84c0-.92-.02-2.1-1.27-2.1-1.27 0-1.47 1-1.47 2.03v3.91h-2.9V10Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="mx-auto mb-5 mt-6 w-[min(1160px,94vw)] border-t border-zinc-200 pt-4 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
        {socialLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            title={item.label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-zinc-600 dark:text-zinc-300 dark:hover:border-violet-500 dark:hover:text-violet-300"
          >
            {item.icon}
          </a>
        ))}
      </div>

      <p>© 2026 My Portfolio. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
