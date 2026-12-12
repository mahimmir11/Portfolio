export const SKILL_CATEGORIES = [
  'ALL',
  'FRONTEND',
  'BACKEND',
  'DATABASE',
  'TOOLS',
  'DESIGN',
];

export const SKILLS = [
  // FRONTEND
  { id: 'html5', name: 'HTML5', category: 'FRONTEND', tag: 'MARKUP', iconKey: 'html' },
  { id: 'css3', name: 'CSS3', category: 'FRONTEND', tag: 'STYLING', iconKey: 'css' },
  { id: 'javascript', name: 'JavaScript', category: 'FRONTEND', tag: 'ES6+', iconKey: 'js' },
  { id: 'reactjs', name: 'React.js', category: 'FRONTEND', tag: 'UI LIBRARY', iconKey: 'react' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'FRONTEND', tag: 'UTILITY CSS', iconKey: 'tailwind' },
  { id: 'mui', name: 'Material UI', category: 'FRONTEND', tag: 'COMPONENTS', iconKey: 'mui' },
  { id: 'nextjs', name: 'Next.js', category: 'FRONTEND', tag: 'FRAMEWORK', iconKey: 'next' },

  // BACKEND
  { id: 'nodejs', name: 'Node.js', category: 'BACKEND', tag: 'RUNTIME', iconKey: 'node' },
  { id: 'expressjs', name: 'Express.js', category: 'BACKEND', tag: 'API SERVER', iconKey: 'express' },
  { id: 'php', name: 'PHP', category: 'BACKEND', tag: 'SERVER', iconKey: 'php' },
  { id: 'python', name: 'Python', category: 'BACKEND', tag: 'SCRIPTING', iconKey: 'python' },

  // DATABASE
  { id: 'mongodb', name: 'MongoDB', category: 'DATABASE', tag: 'NOSQL', iconKey: 'mongo' },
  { id: 'mysql', name: 'MySQL', category: 'DATABASE', tag: 'RELATIONAL', iconKey: 'mysql' },
  { id: 'firebase', name: 'Firebase', category: 'DATABASE', tag: 'CLOUD DB', iconKey: 'firebase' },
  { id: 'sqlite', name: 'SQLite', category: 'DATABASE', tag: 'EMBEDDED', iconKey: 'sqlite' },

  // TOOLS
  { id: 'git', name: 'Git', category: 'TOOLS', tag: 'VERSION CTRL', iconKey: 'git' },
  { id: 'github', name: 'GitHub', category: 'TOOLS', tag: 'HOSTING', iconKey: 'github' },
  { id: 'vscode', name: 'VS Code', category: 'TOOLS', tag: 'EDITOR', iconKey: 'vscode' },
  { id: 'postman', name: 'Postman', category: 'TOOLS', tag: 'API TESTING', iconKey: 'postman' },
  { id: 'prisma', name: 'Prisma', category: 'TOOLS', tag: 'ORM', iconKey: 'prisma' },
  { id: 'vite', name: 'Vite', category: 'TOOLS', tag: 'BUNDLER', iconKey: 'vite' },

  // DESIGN
  { id: 'responsive', name: 'Responsive Design', category: 'DESIGN', tag: 'ADAPTIVE UI', iconKey: 'responsive' },
  { id: 'uiux', name: 'UI/UX Fundamentals', category: 'DESIGN', tag: 'EXPERIENCE', iconKey: 'uiux' },
  { id: 'motion', name: 'Motion for React', category: 'DESIGN', tag: 'ANIMATION', iconKey: 'motion' },
];
