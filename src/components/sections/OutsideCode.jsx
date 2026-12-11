import { useData } from '../../context/DataContext';

const DEFAULT_INTERESTS = [
  'System Design',
  'Technical Writing',
  'Open Source',
  'Product Thinking',
  'Space',
  'Technology',
  'Psychology',
  'History',
  'Fitness',
];

const DEFAULT_BIO =
  'My curiosity goes in a few directions beyond software engineering. I enjoy exploring system design, product thinking, space and technology, psychology, history, and fitness. Always happy to dive deep into how things work.';

export default function OutsideCode() {
  const { data } = useData();
  const general = data?.general || {};

  if (general.showOutsideSection === false) {
    return null;
  }

  const title = general.outsideTitle || 'Outside the code';
  const bio = general.outsideBio || DEFAULT_BIO;
  const interests = Array.isArray(general.outsideInterests)
    ? general.outsideInterests
    : DEFAULT_INTERESTS;

  return (
    <section id="outside-code" className="mb-16 border-t border-border pt-8">
      <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight mb-5 text-fg">
        {title}
      </h2>
      {bio && (
        <p className="text-[0.95rem] leading-[1.8] text-muted max-w-2xl mb-6">
          {bio}
        </p>
      )}
      {interests.length > 0 && (
        <ul aria-label="Interests" className="flex flex-wrap gap-2">
          {interests.map((interest, idx) => (
            <li
              key={`${interest}-${idx}`}
              className="rounded-lg border border-border bg-surface/40 px-3 py-2 text-sm text-muted"
            >
              {interest}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
