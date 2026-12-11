import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { useData } from '../../context/DataContext';
import useTypingEffect from '../../hooks/useTypingEffect';

export default function Hero() {
  const { data } = useData();
  const heroData = data?.hero || {};
  const generalData = data?.general || {};
  const latestExp = data?.experience?.[0];

  const rolesList = heroData.roles
    ? heroData.roles.split(',').map((r) => r.trim()).filter(Boolean)
    : [
        'Full Stack Developer',
        'MERN Stack Developer',
        'React Developer',
        'Node.js Backend Developer',
      ];

  const typingText = useTypingEffect(rolesList, 95, 45, 2200);
  const primaryRole = rolesList[0] || 'Full Stack Developer';
  const name = heroData.name || 'Vivek Kumar';
  const location = generalData.location || 'India';
  const currently = heroData.currently || latestExp?.company || 'Open to work';
  const resumeHref = heroData.resumeUrl || '/Vivek_Full_Stack_Developer.pdf';

  return (
    <section id="hero" className="relative mb-16 mt-4">
      <div className="border border-dashed border-border p-3 font-mono text-[0.65rem] hidden lg:block absolute -top-2 right-0 w-56 bg-bg/80 backdrop-blur-sm">
        <div className="text-accent mb-2 tracking-widest">{'// SPEC'}</div>
        <dl className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-dim tracking-widest shrink-0">ROLE</dt>
            <dd className="text-fg text-right truncate">{primaryRole}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-dim tracking-widest shrink-0">BASE</dt>
            <dd className="text-fg text-right truncate">{location}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-dim tracking-widest shrink-0">CURRENTLY</dt>
            <dd className="text-fg text-right truncate">{currently}</dd>
          </div>
        </dl>
      </div>

      <p className="font-mono text-sm text-muted mb-4 lg:pr-64">Hey, I&apos;m</p>
      <h1 className="font-mono text-[clamp(2.1rem,7vw,3.4rem)] font-bold tracking-tight leading-[1.1] mb-5 uppercase text-fg lg:pr-64">
        {name}.
      </h1>
      <p className="font-mono text-sm text-muted mb-6 min-h-[1.25rem] lg:pr-64">
        <span>{typingText || primaryRole}</span>
        <span
          className="inline-block w-2 h-3.5 bg-accent align-middle ml-1"
          style={{ animation: 'blink 1s step-end infinite' }}
          aria-hidden="true"
        />
        <span className="text-dim"> · {location}</span>
      </p>
      <p className="text-base sm:text-lg text-muted leading-relaxed mb-8 max-w-xl">
        {heroData.bio ||
          "I'm a passionate Full Stack Developer with expertise in building scalable web applications. I love turning complex problems into simple, beautiful, and intuitive designs."}
      </p>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-lg bg-fg text-bg px-4 py-2.5 text-sm font-medium hover:opacity-85 transition-opacity"
        >
          Explore my work <ArrowUpRight size={15} />
        </Link>
        <a
          href={resumeHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-fg hover:border-dim transition-colors"
        >
          <Download size={14} className="text-muted" /> Resume
        </a>
      </div>
    </section>
  );
}
