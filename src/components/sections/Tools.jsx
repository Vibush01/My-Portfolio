import {
  SiFigma,
  SiFramer,
  SiNotion,
  SiCanva,
  SiJira,
  SiClickup,
  SiSlack,
  SiZoho,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiExpress,
  SiFirebase,
  SiVercel,
  SiGithub,
  SiOpenai,
  SiGoogleanalytics,
  SiGooglegemini,
  SiClaude,
  SiJavascript,
  SiDocker,
  SiPostman,
  SiMysql,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaAws, FaBolt, FaLinux, FaGitAlt } from 'react-icons/fa';
import useTheme from '../../hooks/useTheme';
import { useData } from '../../context/DataContext';

const ICON_MAP = {
  Figma: SiFigma,
  Framer: SiFramer,
  Notion: SiNotion,
  Canva: SiCanva,
  Jira: SiJira,
  ClickUp: SiClickup,
  Slack: SiSlack,
  Zoho: SiZoho,
  'VS Code': VscVscode,
  React: SiReact,
  'React.js': SiReact,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  TailwindCSS: SiTailwindcss,
  'Tailwind CSS': SiTailwindcss,
  Hono: FaBolt,
  TypeScript: SiTypescript,
  Express: SiExpress,
  'Express.js': SiExpress,
  Firebase: SiFirebase,
  AWS: FaAws,
  Vercel: SiVercel,
  GitHub: SiGithub,
  'Claude AI': SiClaude,
  Gemini: SiGooglegemini,
  ChatGPT: SiOpenai,
  'Google Analytics': SiGoogleanalytics,
  JavaScript: SiJavascript,
  'Redux Toolkit': SiReact,
  Docker: SiDocker,
  Linux: FaLinux,
  Git: FaGitAlt,
  Postman: SiPostman,
  MySQL: SiMysql,
};

const MONO_LIGHT_ICONS = new Set(['Vercel', 'GitHub', 'Notion']);

export default function Tools() {
  const { theme } = useTheme();
  const { data } = useData();
  const toolsWithIcons = data?.tools || [];

  if (toolsWithIcons.length === 0) return null;

  const renderIcon = (tool) => {
    const IconComponent = ICON_MAP[tool.name];
    if (IconComponent) {
      const iconColor =
        MONO_LIGHT_ICONS.has(tool.name) && theme === 'light'
          ? '#121212'
          : tool.color;
      return <IconComponent className="w-5 h-5 shrink-0" style={{ color: iconColor }} />;
    }

    if (tool.icon?.startsWith('http') || tool.icon?.startsWith('/')) {
      return (
        <img
          src={tool.icon}
          alt={tool.name}
          className="w-5 h-5 object-contain shrink-0"
        />
      );
    }

    return <span className="text-base leading-none shrink-0">{tool.icon}</span>;
  };

  return (
    <section id="tools" className="mb-16 border-t border-border pt-7">
      <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-fg">
        Stack &amp; tools
      </h2>
      <p className="text-[0.95rem] leading-[1.8] text-muted max-w-2xl mb-8">
        Technologies and platforms I use across frontend, backend, cloud, and daily engineering workflows.
      </p>

      <div className="space-y-8">
        {toolsWithIcons.map((toolCategory) => (
          <div key={toolCategory.id || toolCategory.category}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              {toolCategory.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {(toolCategory.items || []).map((tool, index) => (
                <li
                  key={index}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/40 px-3 py-2 text-sm text-fg hover:border-accent transition-colors"
                >
                  {renderIcon(tool)}
                  <span>{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
