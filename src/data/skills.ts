import { profile } from "@/data/site";

export const skills = [
  {
    group: "AI-augmented engineering",
    items: [
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
      "Vercel AI SDK",
      "RAG",
      "Semantic search",
      "Tool calling & agents",
      "MCP",
      "Streaming LLM UIs",
      "Prompt design & evals",
    ],
  },
  {
    group: "Frontend",
    note: `${profile.frontendYears} yrs`,
    items: [
      "React 19",
      "Next.js 14/15",
      "Vite",
      "TypeScript",
      "JavaScript ES6+",
      "TailwindCSS",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "Material-UI",
      "Shadcn UI",
      "Radix UI",
      "Base UI",
      "React Flow",
    ],
  },
  {
    group: "Backend",
    note: `${profile.backendYears} yrs`,
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "WebSocket / Socket.IO", "JWT Auth"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "pgvector"],
  },
  {
    group: "Cloud / DevOps",
    items: [
      "AWS S3",
      "Amplify",
      "Cognito",
      "API Gateway",
      "SNS",
      "SQS",
      "SES",
      "Docker",
      "Git",
      "OpenTelemetry",
      "HyperDX",
      "SonarQube",
    ],
  },
  {
    group: "Integrations",
    items: ["Stripe", "Clerk", "Firebase", "Sentry", "Google Maps API"],
  },
] as const;
