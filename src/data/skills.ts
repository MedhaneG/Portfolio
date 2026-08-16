export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Styled Components', 'Sass', 'Bootstrap', 'Material UI', 'jQuery', 'Angular', 'Vue', 'React Native', 'Redux', 'Zustand', 'Webpack', 'Vite'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Nest.js', 'Fastify', 'Python', 'FastAPI', 'Django', 'Flask', 'GraphQL', 'REST APIs', 'Socket.io', 'Prisma', 'TypeORM', 'BullMQ', 'RabbitMQ', 'Celery', 'gRPC', 'OAuth', 'JWT'],
  },
  {
    title: 'Data & Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'SQLite', 'Firebase', 'Firestore', 'ElasticSearch', 'DynamoDB', 'Supabase', 'Prisma ORM', 'SQLAlchemy', 'Knex.js'],
  },
  {
    title: 'DevOps & Cloud',
    skills: ['AWS (EC2, S3, Lambda, RDS, CloudFront)', 'Docker', 'GitHub Actions', 'CI/CD', 'Vercel', 'Nginx', 'Linux', 'Digital Ocean', 'Heroku', 'Terraform'],
  },
  {
    title: 'AI & Automation',
    skills: ['OpenAI API', 'LangChain', 'n8n', 'AI Agents', 'RAG', 'Vector Databases', 'Web Scraping', 'Puppeteer', 'Selenium', 'pandas', 'scikit-learn', 'Prompt Engineering', 'Claude API'],
  },
  {
    title: 'Testing',
    skills: ['Jest', 'Vitest', 'Cypress', 'Playwright', 'React Testing Library', 'Pytest', 'Supertest', 'Postman', 'Unit Testing', 'Integration Testing', 'E2E Testing'],
  },
  {
    title: 'Tools & Methods',
    skills: ['Git', 'GitHub', 'Agile', 'Scrum', 'JIRA', 'Notion', 'Figma', 'Slack', 'VS Code', 'Cursor'],
  },
];
