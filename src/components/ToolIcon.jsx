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
  SiNextdotjs,
  SiPython,
  SiPostgresql,
  SiCplusplus,
  SiVite,
  SiPnpm,
  SiRedux,
  SiReactquery,
  SiGraphql,
  SiRedis,
  SiSocketdotio,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaAws, FaBolt, FaJava, FaLinux, FaGitAlt } from 'react-icons/fa';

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
  'React.js (v19)': SiReact,
  'Next.js': SiNextdotjs,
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
  Docker: SiDocker,
  Linux: FaLinux,
  Git: FaGitAlt,
  Postman: SiPostman,
  MySQL: SiMysql,
  Python: SiPython,
  PostgreSQL: SiPostgresql,
  'C++': SiCplusplus,
  Java: FaJava,
  Vite: SiVite,
  pnpm: SiPnpm,
  'Redux Toolkit': SiRedux,
  'TanStack Query': SiReactquery,
  GraphQL: SiGraphql,
  Redis: SiRedis,
  'Socket.io': SiSocketdotio,
};

// Icons whose default brand color is dark/black or low-contrast on dark backgrounds
const ADAPTIVE_MONO_ICONS = new Set([
  'Vercel',
  'GitHub',
  'Notion',
  'Next.js',
  'Express',
  'Express.js',
  'Linux',
  'Socket.io',
]);

// Dark brand colors that need brightening in dark mode
const DARK_MODE_COLOR_OVERRIDES = {
  MySQL: '#38bdf8',
  Express: '#ededed',
  'Express.js': '#ededed',
  AWS: '#fbbf24',
  Java: '#f97316',
};

export default function ToolIcon({ tool, theme, sizeClass = 'w-4 h-4' }) {
  const IconComponent = ICON_MAP[tool.name];
  const isDark = theme === 'dark';

  if (IconComponent) {
    let iconColor = tool.color;
    if (ADAPTIVE_MONO_ICONS.has(tool.name)) {
      iconColor = isDark ? '#ededed' : '#121212';
    } else if (isDark && DARK_MODE_COLOR_OVERRIDES[tool.name]) {
      iconColor = DARK_MODE_COLOR_OVERRIDES[tool.name];
    }

    return (
      <IconComponent
        className={`${sizeClass} shrink-0`}
        style={{ color: iconColor }}
      />
    );
  }

  if (tool.icon?.startsWith('http') || tool.icon?.startsWith('/')) {
    return (
      <img
        src={tool.icon}
        alt={tool.name}
        className={`${sizeClass} object-contain shrink-0`}
      />
    );
  }

  return <span className="text-sm leading-none shrink-0">{tool.icon}</span>;
}
