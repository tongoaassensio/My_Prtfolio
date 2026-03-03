import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';
import profileImage from '../assets/me.jpg';

function Home({ projects = [], achievements = [], loadingProjects, loadingAchievements }) {
  const navigate = useNavigate();
  const projectSectionRef = useRef(null);

  const scrollToProjects = () => {
    projectSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-8">
      <RevealOnScroll>
        <section className="grid min-h-[calc(100vh-150px)] items-center gap-6 md:grid-cols-[1fr_0.9fr]">
          <div className="max-w-[620px]">
            <p className="mb-2 text-[clamp(1.65rem,3.2vw,2.6rem)] font-extrabold text-slate-700 dark:text-zinc-100">Hi, I'm TongAn!</p>

            <h1 className="mb-4 text-[clamp(2.8rem,7.5vw,5.4rem)] font-black leading-[0.9] tracking-[0.05em] text-slate-700 dark:text-zinc-100">
              WEB <span className="text-violet-600">DEVELOPER</span>
            </h1>

            <p className="max-w-[560px] text-[15px] leading-7 text-zinc-500 dark:text-zinc-400">
              Hire me so i can pay for muliple AI subscribes.
            </p>

            <div className="my-6 flex flex-wrap gap-4">
              <Button variant="dark" onClick={scrollToProjects}>PROJECTS</Button>
              <Button variant="outline" onClick={() => navigate('/contact')}>HIRE ME</Button>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="w-[min(420px,92%)] overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-xl shadow-zinc-300/35 dark:border-zinc-700 dark:bg-zinc-900 dark:shadow-zinc-950/40">
              <img
                className="block h-[min(74vh,700px)] w-full object-cover object-top"
                src={profileImage}
                alt="TongAn profile"
              />
            </div>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll delay={80}>
        <section ref={projectSectionRef} className="mt-10 mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-zinc-100">My Projects</h2>
          <p className="mb-5 text-sm text-zinc-500 dark:text-zinc-400">Recent works from your connected database</p>

          {loadingProjects ? (
            <p className="text-zinc-500 dark:text-zinc-400">Loading projects...</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="min-h-[118px] rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800/60"
                >
                  <h3 className="truncate text-lg font-bold text-slate-800 dark:text-zinc-100">{project.name}</h3>
                  <p className="mt-1 overflow-hidden text-ellipsis text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    {project.stack}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </RevealOnScroll>

      <RevealOnScroll delay={140}>
        <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-zinc-100">My Achievements</h2>
          <p className="mb-5 text-sm text-zinc-500 dark:text-zinc-400">Awards and recognitions</p>

          {loadingAchievements ? (
            <p className="text-zinc-500 dark:text-zinc-400">Loading achievements...</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((item) => (
                <article
                  key={item.id}
                  className="min-h-[118px] rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800/60"
                >
                  <h3 className="truncate text-lg font-bold text-slate-800 dark:text-zinc-100">{item.title}</h3>
                  <p className="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">{item.event}</p>
                  <small className="mt-2 inline-block text-xs text-zinc-500 dark:text-zinc-400">{item.year}</small>
                </article>
              ))}
            </div>
          )}
        </section>
      </RevealOnScroll>
    </div>
  );
}

export default Home;
