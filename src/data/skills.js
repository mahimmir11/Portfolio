export const SKILL_CATEGORIES = [
  'FRONTEND',
  'BACKEND',
  'DATABASE',
  'TOOLS',
  'DESIGN',
];

export const CATEGORY_DETAILS = {
  FRONTEND: {
    code: 'LAYER_01 // CLIENT INTERFACE',
    title: 'Frontend Development',
    summary:
      'Building fast, accessible, component-driven web interfaces with clean layouts, predictable state flow, and responsive multi-device polish.',
    points: [
      'Modular React.js & Next.js application architecture',
      'Utility-first styling with Tailwind CSS',
      'Semantic HTML5, modern CSS3, and ES6+ JavaScript',
    ],
  },
  BACKEND: {
    code: 'LAYER_02 // SERVER & API LOGIC',
    title: 'Backend Development',
    summary:
      'Designing structured REST APIs, authentication workflows, role-based access control, and reliable server-side business logic.',
    points: [
      'RESTful API servers with Node.js & Express.js',
      'Role-based workflows for admins, recruiters, doctors & users',
      'Server-side request validation, middleware, and scalable routing',
    ],
  },
  DATABASE: {
    code: 'LAYER_03 // DATA PERSISTENCE',
    title: 'Database Management',
    summary:
      'Structuring relational tables and NoSQL document collections for clean data integrity, fast querying, and real-time cloud sync.',
    points: [
      'Relational schema design & queries with MySQL',
      'Document modeling with MongoDB for flexible web backends',
      'Real-time synchronization & auth with Firebase / Firestore',
    ],
  },
  TOOLS: {
    code: 'LAYER_04 // WORKFLOW & INFRASTRUCTURE',
    title: 'Developer Tooling',
    summary:
      'Maintaining clean version control, type-safe ORM database access, API endpoint testing, and rapid build workflows.',
    points: [
      'Source control, branching & collaboration via Git and GitHub',
      'Schema modeling & queries with Prisma ORM and Postman testing',
      'Fast local development and production bundling with Vite & VS Code',
    ],
  },
  DESIGN: {
    code: 'LAYER_05 // INTERACTION & UX',
    title: 'UI/UX & Motion Design',
    summary:
      'Crafting intuitive user journeys, clear visual hierarchy, adaptive mobile layouts, and purposeful motion choreography.',
    points: [
      'Mobile-first responsive layouts across 320px to 1440px+',
      'Clean visual hierarchy, contrast, and keyboard accessibility',
      'Smooth hardware-accelerated transitions with Motion for React',
    ],
  },
};

export const SKILLS = [
  // FRONTEND
  {
    id: 'html5',
    name: 'HTML5',
    category: 'FRONTEND',
    tag: 'MARKUP',
    iconKey: 'html',
    detail: 'Semantic document structure, accessible landmarks, forms, and SEO-friendly markup.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'FRONTEND',
    tag: 'STYLING',
    iconKey: 'css',
    detail: 'Modern Flexbox, Grid layouts, custom properties, keyframe animations, and responsive media queries.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'FRONTEND',
    tag: 'ES6+',
    iconKey: 'js',
    detail: 'Asynchronous workflows, DOM architecture, API consumption, and modular ES6+ application logic.',
  },
  {
    id: 'reactjs',
    name: 'React.js',
    category: 'FRONTEND',
    tag: 'UI LIBRARY',
    iconKey: 'react',
    detail: 'Reusable component architecture, custom hooks, dynamic routing, and interactive web applications.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'FRONTEND',
    tag: 'UTILITY CSS',
    iconKey: 'tailwind',
    detail: 'Rapid design-system implementation with consistent spacing, dark themes, and responsive breakpoints.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'FRONTEND',
    tag: 'FRAMEWORK',
    iconKey: 'next',
    detail: 'Full-stack React routing, server-rendered pages, API handlers, and production web optimization.',
  },

  // BACKEND
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'BACKEND',
    tag: 'RUNTIME',
    iconKey: 'node',
    detail: 'Event-driven server runtime powering scalable API services, middleware, and serverless functions.',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'BACKEND',
    tag: 'API SERVER',
    iconKey: 'express',
    detail: 'Structured REST route handlers, request validation, authentication middleware, and error handling.',
  },
  // DATABASE
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'DATABASE',
    tag: 'NOSQL',
    iconKey: 'mongo',
    detail: 'Flexible document schemas and collection queries for MERN stack web applications.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'DATABASE',
    tag: 'RELATIONAL',
    iconKey: 'mysql',
    detail: 'Normalized relational tables, foreign-key relationships, and structured queries for placement & enterprise apps.',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'DATABASE',
    tag: 'CLOUD DB',
    iconKey: 'firebase',
    detail: 'Real-time Firestore sync, authentication, and document storage for mobile and web apps.',
  },
  // TOOLS
  {
    id: 'git',
    name: 'Git',
    category: 'TOOLS',
    tag: 'VERSION CTRL',
    iconKey: 'git',
    detail: 'Clean commit history, branching, safe rollbacks, and structured source code management.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'TOOLS',
    tag: 'HOSTING',
    iconKey: 'github',
    detail: 'Remote repository hosting, CI/CD deployment triggers, and collaborative code management.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'TOOLS',
    tag: 'EDITOR',
    iconKey: 'vscode',
    detail: 'Primary development environment configured with linting, debugging, and integrated terminal workflows.',
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'TOOLS',
    tag: 'API TESTING',
    iconKey: 'postman',
    detail: 'Verifying REST endpoints, payload validation, auth headers, and API response contracts.',
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'TOOLS',
    tag: 'ORM',
    iconKey: 'prisma',
    detail: 'Declarative schema migrations and type-safe relational queries over MySQL in Node.js backends.',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'TOOLS',
    tag: 'BUNDLER',
    iconKey: 'vite',
    detail: 'Instant HMR dev server and optimized production asset bundling for React applications.',
  },

  // DESIGN
  {
    id: 'responsive',
    name: 'Responsive Design',
    category: 'DESIGN',
    tag: 'ADAPTIVE UI',
    iconKey: 'responsive',
    detail: 'Fluid grid and flex layouts verified across mobile (320px/375px), tablet (768px), and desktop (1440px).',
  },
  {
    id: 'uiux',
    name: 'UI/UX Fundamentals',
    category: 'DESIGN',
    tag: 'EXPERIENCE',
    iconKey: 'uiux',
    detail: 'Clear visual hierarchy, readable contrast, intuitive navigation flows, and accessible interactive states.',
  },
  {
    id: 'motion',
    name: 'Motion for React',
    category: 'DESIGN',
    tag: 'ANIMATION',
    iconKey: 'motion',
    detail: 'Smooth layout transitions, staggered entrances, scroll reveals, and reduced-motion accessibility.',
  },
];
