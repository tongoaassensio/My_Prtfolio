import RevealOnScroll from '../components/RevealOnScroll';
import SectionTitle from '../components/SectionTitle';

function Projects({ projects, loading, error }) {
  return (
    <RevealOnScroll>
      <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <SectionTitle title="Projects" subtitle="Selected work" />

        {error && <p className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">{error}</p>}

        {loading ? (
          <p className="text-zinc-500 dark:text-zinc-400">Loading projects...</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800/60">
                <h3 className="text-xl font-bold text-slate-800 dark:text-zinc-100">{project.name}</h3>
                <p className="mt-1 text-zinc-500 dark:text-zinc-400">{project.stack}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </RevealOnScroll>
  );
}

export default Projects;