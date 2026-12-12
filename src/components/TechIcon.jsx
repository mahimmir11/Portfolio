import {
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Layers,
  Layout,
  MonitorSmartphone,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

export default function TechIcon({ iconKey, className = 'h-5 w-5' }) {
  switch (iconKey) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8 8h8l-.4 4H9l.3 3 2.7.9 2.7-.9.2-1.8" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M7.5 8h9l-4.5 3.5h4l-.5 4.2-3.5 1.1-3.5-1.1" />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M10 10v5a2 2 0 0 1-2 2H7" />
          <path d="M17 11.2c-.3-.7-1-1.2-1.8-1.2-1.1 0-1.9.7-1.9 1.6 0 1.9 3.7 1.3 3.7 3.4 0 1.1-.9 1.9-2.1 1.9-1 0-1.8-.5-2.1-1.3" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M6.5 9.5C7.6 6.8 9.6 5.5 12.2 5.5c3.2 0 3.7 2.4 5.3 2.8 1.1.3 2.1-.1 3-1.1-1.1 2.7-3.1 4-5.7 4-3.2 0-3.7-2.4-5.3-2.8-1.1-.3-2.1.1-3 1.1z" />
          <path d="M3.5 15.5c1.1-2.7 3.1-4 5.7-4 3.2 0 3.7 2.4 5.3 2.8 1.1.3 2.1-.1 3-1.1-1.1 2.7-3.1 4-5.7 4-3.2 0-3.7-2.4-5.3-2.8-1.1-.3-2.1.1-3 1.1z" />
        </svg>
      );
    case 'mui':
      return <Layers className={className} aria-hidden="true" />;
    case 'next':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5V8.5l7.5 9.5M15 8.5v4" />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <polygon points="12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case 'express':
      return <Server className={className} aria-hidden="true" />;
    case 'php':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'python':
      return <Code2 className={className} aria-hidden="true" />;
    case 'mongo':
    case 'mysql':
    case 'sqlite':
      return <Database className={className} aria-hidden="true" />;
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M5 17.5L8.2 4.5l4.1 7.6M5 17.5L15.6 7l3.4 10.5L12 21l-7-3.5z" />
        </svg>
      );
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={className} aria-hidden="true" />;
    case 'postman':
      return <Zap className={className} aria-hidden="true" />;
    case 'prisma':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
          <path d="M12 3L4.5 16.8 11.2 21l8.3-3.6L12 3z" />
          <path d="M12 3l-.8 18" />
        </svg>
      );
    case 'vite':
      return <Zap className={className} aria-hidden="true" />;
    case 'responsive':
      return <MonitorSmartphone className={className} aria-hidden="true" />;
    case 'uiux':
      return <Layout className={className} aria-hidden="true" />;
    case 'motion':
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
