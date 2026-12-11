import { useState } from 'react';
import { Award, ChevronLeft, ChevronRight, GraduationCap, Layers } from 'lucide-react';
import { useData } from '../../context/DataContext';
import useTheme from '../../hooks/useTheme';
import SectionHeader from '../SectionHeader';
import CornerDots from '../CornerDots';
import ToolIcon from '../ToolIcon';

export default function About() {
  const { theme } = useTheme();
  const { data } = useData();
  const tools = data?.tools || [];
  const education = data?.education || [];
  const certifications = data?.certifications || [];

  const [certPage, setCertPage] = useState(0);
  const certsPerPage = 2;
  const totalPages = Math.max(1, Math.ceil(certifications.length / certsPerPage));
  const safeCertPage = Math.min(certPage, totalPages - 1);
  const visibleCerts = certifications.slice(
    safeCertPage * certsPerPage,
    (safeCertPage + 1) * certsPerPage
  );

  const defaultBio = [
    "I'm a passionate Full Stack Developer with expertise in building scalable web applications using modern technologies like React 19, TypeScript, Hono, and the MERN stack.",
    "With experience at HeadStart, Bluestock Fintech, and Agami Technologies, I've developed high-performance dashboards, real-time systems, secure authentication flows, and enterprise loan management systems.",
    "When I'm not coding, you'll find me exploring new technologies and writing technical blog posts.",
  ];

  const bioParagraphs = data?.general?.bio
    ? data.general.bio.split('\n').map((p) => p.trim()).filter(Boolean)
    : defaultBio;

  const aboutTitle = data?.general?.aboutTitle || 'A bit about me';

  return (
    <section id="about" className="mb-16">
      <SectionHeader label="About" index="01/04" />

      <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight mb-6 text-fg">
        {aboutTitle}
      </h2>

      <div className="text-[0.95rem] leading-[1.8] text-muted max-w-2xl space-y-5 mb-12">
        {bioParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* Education & Certifications */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted mb-3">
            <GraduationCap size={14} className="text-accent" />
            <span>Education</span>
          </div>
          <div className="space-y-3">
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative border border-dashed border-border bg-surface/40 p-4"
              >
                <CornerDots />
                <p className="font-mono text-sm font-bold text-fg">
                  {edu.degree}
                </p>
                <p className="text-sm text-accent mt-1">{edu.school}</p>
                <p className="font-mono text-xs text-dim mt-1.5">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <Award size={14} className="text-accent" />
              <span>Certifications</span>
            </div>
            {certifications.length > certsPerPage && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCertPage((p) => Math.max(0, p - 1))}
                  disabled={safeCertPage === 0}
                  aria-label="Previous certifications"
                  className="w-6 h-6 flex items-center justify-center rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft size={13} />
                </button>
                <span className="font-mono text-[0.65rem] text-dim px-1">
                  {safeCertPage + 1}/{totalPages}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCertPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                  disabled={safeCertPage === totalPages - 1}
                  aria-label="Next certifications"
                  className="w-6 h-6 flex items-center justify-center rounded border border-border text-muted hover:text-fg hover:border-dim disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight size={13} />
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {visibleCerts.map((cert, index) => (
              <div
                key={cert.id || safeCertPage * certsPerPage + index}
                className="border border-border bg-surface/40 p-3.5 flex items-center gap-3 hover:border-accent/60 transition-colors"
              >
                <span className="w-8 h-8 rounded border border-border bg-bg flex items-center justify-center text-base shrink-0">
                  {cert.icon || '📜'}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-fg leading-snug line-clamp-2">
                    {cert.name}
                  </p>
                  <p className="font-mono text-[0.7rem] text-muted mt-0.5">
                    {cert.source}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Unified Stack & Tools */}
      {tools.length > 0 && (
        <div id="tools" className="border-t border-border pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <Layers size={14} className="text-accent" />
              <span>Stack &amp; Tools</span>
            </div>
            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-dim">
              Core Technologies
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed mb-6 max-w-2xl">
            Languages, frameworks, cloud platforms, and developer tools I build with daily.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            {tools.map((toolCategory) => (
              <div
                key={toolCategory.id || toolCategory.category}
                className="relative border border-dashed border-border bg-surface/30 p-4"
              >
                <CornerDots />
                <h3 className="font-mono text-[0.7rem] uppercase tracking-widest text-accent mb-3">
                  {toolCategory.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {(toolCategory.items || []).map((tool, index) => (
                    <li
                      key={tool.name || index}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm text-fg hover:border-accent transition-colors"
                    >
                      <ToolIcon tool={tool} theme={theme} sizeClass="w-4 h-4" />
                      <span>{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
