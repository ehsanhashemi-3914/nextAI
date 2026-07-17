import {
  Sparkles,
  BarChart3,
  Workflow,
  Users,
  ShieldCheck,
  Plug,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
};

export const features: Feature[] = [
  {
    icon: Sparkles,
    title: "AI Automation",
    description:
      "Turn multi-step busywork into a single trigger. NexaAI drafts, decides, and executes tasks that used to sit in someone's queue for days.",
    accent: "from-brand-indigo to-brand-violet",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description:
      "Live dashboards surface the three metrics that matter today, not three hundred that don't, with anomalies flagged before they become incidents.",
    accent: "from-brand-violet to-brand-cyan",
  },
  {
    icon: Workflow,
    title: "Workflow Management",
    description:
      "Map any process visually, from intake to approval, and let NexaAI route work to the right person, system, or model automatically.",
    accent: "from-brand-cyan to-brand-indigo",
  },
  {
    icon: Users,
    title: "Real-time Collaboration",
    description:
      "See teammates' cursors, comments, and edits the instant they happen, so reviews take minutes instead of a week of email threads.",
    accent: "from-brand-indigo to-brand-rose",
  },
  {
    icon: ShieldCheck,
    title: "Data Security",
    description:
      "SOC 2 Type II controls, field-level encryption, and full audit trails come standard, so security review is a formality, not a blocker.",
    accent: "from-brand-rose to-brand-violet",
  },
  {
    icon: Plug,
    title: "API Integration",
    description:
      "Connect the tools your team already lives in with typed SDKs, webhooks, and a REST API that ships new endpoints every sprint.",
    accent: "from-brand-violet to-brand-cyan",
  },
];

export const trustedCompanies = [
  "Vantify",
  "Northwind Labs",
  "Corvus Systems",
  "Halcyon",
  "Brightloop",
  "Ferrion",
];

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    description: "For individuals and small teams automating their first workflows.",
    features: [
      "Up to 3 active workflows",
      "1,000 AI actions / month",
      "Core analytics dashboard",
      "Email support",
      "1 workspace seat",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$49",
    period: "/month",
    description: "For growing teams that need collaboration and deeper insight.",
    features: [
      "Unlimited workflows",
      "25,000 AI actions / month",
      "Advanced analytics & reporting",
      "Priority support, 24/5",
      "Up to 20 workspace seats",
      "Custom integrations",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations that need scale, security, and control.",
    features: [
      "Unlimited everything",
      "Dedicated infrastructure",
      "SSO, SCIM & audit logs",
      "24/7 white-glove support",
      "Unlimited seats",
      "Custom SLA & onboarding",
    ],
    cta: "Talk to Sales",
    highlighted: false,
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Maya Chen",
    role: "VP of Operations",
    company: "Vantify",
    quote:
      "We replaced four internal tools with NexaAI's workflow builder in a single quarter. Our approval cycle time dropped from six days to under one.",
    initials: "MC",
  },
  {
    name: "Daniel Osei",
    role: "Head of Data",
    company: "Corvus Systems",
    quote:
      "The analytics layer alone paid for itself. We caught a churn pattern in week two that would have taken us a full quarter to notice manually.",
    initials: "DO",
  },
  {
    name: "Priya Nair",
    role: "CTO",
    company: "Brightloop",
    quote:
      "Integration was the easiest part of any platform migration we've done. Their API and webhook design feels like it was built by people who actually ship software.",
    initials: "PN",
  },
];

export const faqs = [
  {
    question: "What exactly does NexaAI automate?",
    answer:
      "NexaAI connects to the tools you already use, like your CRM, spreadsheets, support desk, and internal databases, and lets you build workflows that move data, trigger approvals, and generate reports without manual steps. Most teams start with one repetitive process and expand from there.",
  },
  {
    question: "Do I need engineering resources to set it up?",
    answer:
      "No. The workflow builder is visual and drag-and-drop, so operations and business teams typically build their own automations. Engineering only gets involved if you want to use our REST API or SDKs for custom, code-level integrations.",
  },
  {
    question: "How is my data secured?",
    answer:
      "All data is encrypted in transit and at rest, and every workspace runs on isolated infrastructure. NexaAI maintains SOC 2 Type II compliance, and Enterprise plans include SSO, SCIM provisioning, and full audit logging.",
  },
  {
    question: "Can I switch or cancel my plan at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel from your billing settings at any time. Downgrades and cancellations take effect at the end of your current billing cycle, and there are no long-term contracts on Starter or Professional plans.",
  },
  {
    question: "Does NexaAI integrate with our existing software stack?",
    answer:
      "NexaAI ships with pre-built connectors for popular CRMs, help desks, spreadsheets, and messaging tools, plus a typed REST API and webhooks for anything custom. Enterprise plans include support for building bespoke connectors with our solutions team.",
  },
];

export const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#showcase" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
    { label: "API Docs", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
};
