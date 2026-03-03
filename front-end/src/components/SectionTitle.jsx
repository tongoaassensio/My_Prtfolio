function SectionTitle({ title, subtitle }) {
  return (
    <header className="mb-5">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl dark:text-zinc-100">{title}</h2>
      {subtitle ? <p className="mt-2 text-[15px] text-zinc-500 dark:text-zinc-400">{subtitle}</p> : null}
    </header>
  );
}

export default SectionTitle;