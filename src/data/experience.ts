export interface Experience {
  company: string;
  role: string;
  period: string;
  highlight: string;
  bullets: string[];
  technologies: string[];
  url?: string;
}

export const experiences: Experience[] = [
  {
    company: 'Streamlyne',
    role: 'Senior Software Engineer',
    period: '2023 - 2025',
    url: 'https://streamlyne.com/fundfit/',
    highlight: 'Built features and maintained FundFit AI, an AI-powered research funding platform used by major US universities and research institutions, helping researchers discover hidden funding sources with intelligent matching.',
    bullets: [
      'Developed and maintained core platform features for FundFit AI, serving institutions like MIT, Harvard, NMSU, and UNCO with AI-driven grant matching and funding discovery.',
      'Implemented natural language search capabilities powered by AI that understands both language and intent, surfacing non-obvious funding opportunities from public and private databases.',
      'Built Slack and Teams integrations delivering tailored funding notifications directly to researchers, eliminating the need to manually search for opportunities.',
      'Developed AI-driven reverse-match team-building features that identify strong researcher collaborators based on current funding trends and research profiles.',
      'Contributed to the platform\'s competitive advantage over legacy tools (SPiN, Pivot-RP) through modern AI capabilities including transparent reasoning and expandable web search.',
    ],
    technologies: ['Next.js', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'OpenAI API', 'Slack API', 'Teams API', 'AI/ML', 'Vercel'],
  },
  {
    company: 'FlowConnect',
    role: 'Senior Software Engineer',
    period: '2022 - 2023',
    url: 'https://flowconnect.app/',
    highlight: 'Built from scratch a modular integration platform (iPaaS) that connects enterprise tools without custom code, enabling rapid deployment of integrations in minutes instead of months.',
    bullets: [
      'Architected and built the entire FlowConnect platform from the ground up — a modular integration framework that connects enterprise tools like HubSpot, Salesforce, Slack, Snowflake, and Jira.',
      'Designed the connector architecture using reusable code blocks, allowing new integrations to leverage existing capabilities rather than building from scratch each time.',
      'Built the real-time data synchronization engine handling bi-directional data flows between cloud platforms with proper error handling and retry logic.',
      'Implemented security-first design with encrypted data transit, proper authentication flows (OAuth 2.0), and audit logging for enterprise compliance requirements.',
      'Developed the customer-facing dashboard for monitoring integration health, managing connectors, and configuring data mappings with zero-code configuration.',
    ],
    technologies: ['React', 'Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'OAuth 2.0', 'REST APIs', 'Webhooks'],
  },
  {
    company: 'Heycurrent',
    role: 'Senior Software Engineer',
    period: '2023 - 2024',
    url: '#',
    highlight: 'Built from scratch an AI agent SaaS that automatically detects decisions made in Slack conversations and proposes updates to Notion documentation, keeping company knowledge always current.',
    bullets: [
      'Architected and built the entire Heycurrent platform from the ground up — an AI agent that monitors Slack channels for decisions, policy changes, and product updates while intelligently filtering out chatter.',
      'Developed the AI detection engine using OpenAI that distinguishes actionable decisions from casual conversation with high precision, prompting users to update their knowledge base with one click.',
      'Built the Notion integration layer that proposes structured documentation updates with side-by-side diffs, immutable audit trails, and full version history.',
      'Implemented approval-gated writes ensuring nothing reaches Notion without explicit user confirmation, with scoped channel access for security and privacy.',
      'Designed the n8n-powered automation pipeline for end-to-end workflow orchestration including Slack event processing, AI analysis, and Notion page updates.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'OpenAI API', 'Slack API', 'Notion API', 'n8n', 'PostgreSQL', 'Redis', 'Vercel', 'AI Agents'],
  },
  {
    company: 'Firehouse Dolls',
    role: 'Senior Software Engineer',
    period: '2022 - 2023',
    url: 'https://www.firehousedolls.com',
    highlight: 'Migrated the entire platform from Replit to AWS infrastructure, built new features, and maintained the application serving the firefighter community.',
    bullets: [
      'Led the complete migration from Replit hosting to AWS infrastructure including EC2, S3, CloudFront, and RDS, achieving improved performance and reliability.',
      'Rebuilt deployment pipeline with CI/CD using GitHub Actions, automated testing, and zero-downtime deployments.',
      'Developed new features including event management, model application system, calendar integration for DJ segments, and contest entry functionality.',
      'Implemented responsive redesign improving mobile experience for 60%+ of traffic, with optimized image loading and lazy content delivery.',
      'Maintained ongoing platform stability, security patches, performance monitoring, and feature iterations based on user feedback.',
    ],
    technologies: ['React', 'Node.js', 'AWS (EC2, S3, CloudFront, RDS)', 'PostgreSQL', 'GitHub Actions', 'Docker', 'Nginx', 'CI/CD'],
  },
];
