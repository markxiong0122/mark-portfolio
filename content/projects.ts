export interface Project {
  id: string;
  title: string;
  meta: string;
  summary: string;
  links: Array<{ url: string; label: string }>;
  hasCaseStudy: boolean;
  content?: string;
}

export const projects: Project[] = [
  {
    id: "mapi-social",
    title: "mapi.social",
    meta: "Co-founder | Currently building",
    summary:
      "lives in your contacts and finds people connected to you that you might not know yet. when u have a plan, it reaches out to them and makes sure u have a good time.",
    links: [{ url: "https://mapi.social", label: "mapi.social" }],
    hasCaseStudy: false,
  },
  {
    id: "coalition",
    title: "Coalition",
    meta: "Security Apps Team Intern | Summer 2025",
    summary:
      "(one of the greatest team i've worked with, shoutout to them) helped people make sense of their cyber risk posture with Control, some major work includes building out an onboarding flow that drove $56k in revenue its first week live.",
    links: [{ url: "https://www.coalitioninc.com/control", label: "coalition control" }],
    hasCaseStudy: false,
  },
  {
    id: "chrome-status",
    title: "Google Chrome",
    meta: "Google Summer of Code Contributor | Summer 2024",
    summary:
      "worked on chromestatus.com doing tech unification across the platform — cleaned up and unified the frontend/backend systems that web developers and browser engineers use to track feature rollouts in chromium.",
    links: [{ url: "https://chromestatus.com", label: "chromestatus.com" }],
    hasCaseStudy: false,
  },
  {
    id: "snowmap",
    title: "Snowmap",
    meta: "Co-founder | 4,000 MAUs",
    summary:
      "ski resort info platform helping skiers find the best snow & plan their ski trips. offline now, but was fun building.",
    links: [],
    hasCaseStudy: false,
  },
];
