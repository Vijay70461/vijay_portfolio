export type Commit = {
  hash: string;
  date: string;
  type: "feat" | "init" | "chore" | "perf";
  message: string;
  details?: string[];
};

export const experience: Commit[] = [
  {
    hash: "a13f9c2",
    date: "2026-04",
    type: "feat",
    message: "full-stack ownership: 13 NestJS microservices + event-driven AWS",
    details: [
      "Designed and built 13 NestJS microservices for an enterprise performance-management SaaS.",
      "Event-driven workflows with AWS SNS + SQS; SES for transactional email; S3 + Amplify for storage and deploys.",
      "Kept Prisma schemas and API contracts consistent across old and new services.",
    ],
  },
  {
    hash: "7c2e1b8",
    date: "2026-01",
    type: "feat",
    message: "multi-tenant React 19 platform with RBAC and AI search",
    details: [
      "5-level work hierarchy, AWS Cognito auth, role-based access and real-time WebSocket updates.",
      "Helped integrate the Vercel AI SDK with pgvector for executive summaries and semantic search.",
    ],
  },
  {
    hash: "e4d07aa",
    date: "2025-06",
    type: "feat",
    message: "AI SaaS frontends with Stripe, Clerk and streaming chat",
    details: [
      "Streaming AI chat over WebSockets that accepts text, images and video.",
      "Full Stripe subscription lifecycle: tiers, pause/resume, tax by ZIP, referrals.",
    ],
  },
  {
    hash: "91bb3f0",
    date: "2025-01",
    type: "feat",
    message: "real-time healthcare IoT dashboards (Socket.IO + Firebase)",
  },
  {
    hash: "5f6a2d1",
    date: "2024-03",
    type: "perf",
    message: "route-planning UI with Google Maps; 15% lower logistics costs",
  },
  {
    hash: "0c0ffee",
    date: "2023-02",
    type: "init",
    message: "Software Engineer @ Sigma Solve Ltd., Ahmedabad",
    details: ["Frontend for 8+ production apps. Recognized as a Consistent High Performer; mentored junior developers."],
  },
  {
    hash: "2019gtu",
    date: "2019",
    type: "chore",
    message: "B.E. Computer Engineering, Gujarat Technological University (2014–2019)",
  },
];
