import RevealOnScroll from '../components/RevealOnScroll';
import SectionTitle from '../components/SectionTitle';

function About() {
  return (
    <RevealOnScroll>
      <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <SectionTitle title="About Me" subtitle="A short introduction" />
        <p className="max-w-3xl text-[15px] leading-7 text-zinc-500 dark:text-zinc-400">
          Hi, I’m Art Tongan — a passionate Web Developer who loves building modern, responsive, and user-friendly web applications. I enjoy turning ideas into clean, functional digital experiences using technologies like React, JavaScript, and modern CSS frameworks.

I focus on writing maintainable code, creating smooth user interfaces, and continuously improving my skills. Whether it's building a portfolio, an admin dashboard, or a full-stack application, I enjoy solving problems and bringing projects to life.

I’m always learning, experimenting with new tools, and finding smarter ways to build better software.
        </p>
      </section>
    </RevealOnScroll>
  );
}

export default About;