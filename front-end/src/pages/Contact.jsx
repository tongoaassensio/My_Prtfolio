import RevealOnScroll from '../components/RevealOnScroll';
import SectionTitle from '../components/SectionTitle';

function Contact() {
  return (
    <RevealOnScroll>
      <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <SectionTitle title="Contact" subtitle="Let's work together" />
        <div className="grid gap-3 text-[15px] text-zinc-500 dark:text-zinc-400">
          <p>
            <span className="font-semibold text-zinc-700 dark:text-zinc-200">Email:</span> arttongan8@gmail.com
          </p>
          <p>
            <span className="font-semibold text-zinc-700 dark:text-zinc-200">Phone:</span> 0712566918
          </p>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export default Contact;