import { profile, site } from "@/data/site";

export type Milestone = { period: string; text: string };

export type Role = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  milestones: Milestone[];
};

export const experience: Role[] = [
  {
    company: profile.companyLegalName,
    role: "Software Engineer",
    period: `${profile.startedShort} – Present`,
    location: site.location,
    summary:
      "Started on the frontend, now own features end to end. Recognized as a Consistent High Performer and mentor junior developers on the team.",
    milestones: [
      {
        period: "2026",
        text: `Took full-stack ownership of Phase 2 of an enterprise SaaS platform: designed and built ${profile.microservices} NestJS microservices, with SNS/SQS messaging, SES email, and S3 + Amplify for files and deploys.`,
      },
      {
        period: "2026",
        text: "Built the React 19 frontend for Phase 1: multi-tenant RBAC with AWS Cognito, real-time updates, and AI summaries with pgvector search.",
      },
      {
        period: "2025",
        text: "Shipped an AI pet-training SaaS in Next.js 15, including a streaming chat assistant that accepts photos and video, and the full Stripe subscription lifecycle.",
      },
      {
        period: "2025",
        text: "Built real-time dashboards for a healthcare IoT platform: live device data over Socket.IO, alert escalation, audit logs, and Firebase push notifications.",
      },
      {
        period: "2024",
        text: "Built a route-planning UI on Google Maps for a US trucking company. Its fleet dashboard helped cut logistics costs by 15%.",
      },
      {
        period: "2023",
        text: "Built the carrier and shipper portals in Next.js for a freight brokerage platform.",
      },
    ],
  },
];
