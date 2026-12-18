type ImageAsset = { src: string; alt: string; width: number; height: number; caption?: string };

export const profile = {
  firstName: "Hussain",
  lastName: "Malik",
  initials: "HM",
  name: "Hussain Malik",
  title: "Full-Stack & Mobile Application Developer",
  location: "Pakistan",
  education: {
    degree: "BS Computer Engineering",
    institution: "COMSATS University Islamabad",
    campus: "Lahore Campus",
    period: "Sep 2021 – Jul 2025",
  },
  homepageTitle: "Full-Stack & Mobile App Developer",
  homepageHeadline: "Have an idea? Let’s build it.",
  homepageIntro: "I build reliable mobile and web applications, from the first screen to the backend. Whether you're starting something new or improving an existing product, I'm here to help.",
  introduction: "I build web and mobile applications. Based in Pakistan, I’m open to remote full-time and freelance opportunities.",
  bio: "I started with native iOS development and now build mobile and web products across the interface, backend, and integrations. I studied computer engineering, which gave me a foundation in how software and hardware work together.",
  email: "hussain.ce.com@gmail.com",
  whatsapp: "+923366038129",
  github: "https://github.com/Hussain-Malik-085",
  linkedin: "https://www.linkedin.com/in/hussain-ce/",
  portrait: { src: "/images/hussain-malik.webp", alt: "Portrait of Hussain Malik" },
  resume: "/Hussain-Malik-Resume.pdf",
  siteUrl: process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

export const experience = {
  company: "MetaDots",
  role: "Software Developer",
  period: "2025 – Present",
  summary: "I started in native iOS development, then took on cross-platform mobile, web frontend, and backend work. My work has included feature development, third-party integrations, and release management.",
};

export type Skill = { name: string; icon?: string };

export const coreSkills: Skill[] = [
  { name: "Swift", icon: "swift" },
  { name: "React Native", icon: "react" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "React", icon: "react" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "HTML", icon: "html5" },
];

export const skillGroups: { label: string; skills: Skill[] }[] = [
  { label: "Core Technologies", skills: coreSkills },
  {
    label: "Integrations & Platforms",
    skills: [
      { name: "Redis", icon: "redis" },
      { name: "Authorize.net" },
      { name: "iOS SDKs", icon: "ios" },
      { name: "Stripe", icon: "stripe" },
      { name: "App Store Connect", icon: "appstore" },
      { name: "Google Play Console", icon: "googleplay" },
      { name: "Resend", icon: "resend" },
      { name: "Intercom", icon: "intercom" },
      { name: "AppsFlyer", icon: "appsflyer" },
      { name: "Slack", icon: "slack" },
      { name: "HubSpot", icon: "hubspot" },
      { name: "RevenueCat", icon: "revenuecat" },
    ],
  },
  {
    label: "Additional Engineering Skills",
    skills: [
      { name: "C++", icon: "cplusplus" },
      { name: "ESP32 Programming", icon: "espressif" },
      { name: "Microcontroller Integration" },
      { name: "Internet of Things (IoT)" },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  role: string;
  period: string;
  links: { label: string; url: string }[];
  operatorUrl?: string;
  status: string;
  platforms: string;
  highlights: { title: string; detail: string }[];
  architecture: { label: string; detail: string }[];
  challenges: { title: string; challenge: string; solution: string; outcome: string }[];
  integrations: { name: string; detail: string }[];
  stack: { label: string; skills: Skill[] }[];
  image: ImageAsset;
  context: string;
};

export const projects: Project[] = [
  {
    slug: "canoja",
    name: "Canoja",
    category: "Discovery platform",
    role: "Full-Stack Developer",
    period: "Aug – Dec 2026",
    context: "I worked across the mobile app, web frontend, and API, building consumer discovery, operator tools, subscription workflows, and administrative interfaces. My work included refining the admin panel UI and aligning behavior across mobile and web.",
    tagline: "Location-based discovery, business catalogs, and licensing information.",
    overview: "Canoja is a pre-launch platform for adult consumers and cannabis businesses. Its planned consumer experience connects local discovery with published licensing information. Operator tools support managing business profiles, products, and subscriptions, while administrative tools support data review and reporting.",
    links: [{ label: "Official website", url: "https://canoja.com/" }],
    operatorUrl: "http://54.227.140.191/",
    status: "Pre-launch",
    platforms: "Mobile, web, backend",
    highlights: [
      { title: "Product management", detail: "Built catalog management on web and mobile, including product search, CSV imports, SKU validation, visibility controls, and a reviewed correction workflow." },
      { title: "Map and tile views", detail: "Developed location-ranked discovery with paginated results, map and tile views, synchronized selections, viewport-based search, and consistent filters. Added explicit area search and improved location fallback and browsing continuity." },
      { title: "Admin panel and reporting", detail: "Refined administrative interfaces for retailer management, licensing imports, evidence review, and regional reporting. Added job progress, refresh status, and streamed CSV exports with cancellation." },
      { title: "Business subscriptions", detail: "Implemented Authorize.Net checkout, Apple purchase verification and restoration, and RevenueCat purchase flows. Connected subscriptions to the selected business across clients." },
      { title: "Claims and license reviews", detail: "Implemented business claim and verification workflows, including correction requests, supporting evidence, and auditable administrator review." },
      { title: "Reliability and consistency", detail: "Improved loading, pagination, scroll restoration, business-hours display, and license-status labels. Added regression tests for billing, imports, catalog rules, and discovery." },
    ],
    architecture: [
      { label: "Clients", detail: "React Native for iOS and Android; React web interfaces for consumers, operators, and administrators." },
      { label: "API and data", detail: "Shared Node.js and Express services with MongoDB and Mongoose for business, licensing, catalog, and subscription data." },
      { label: "Supporting services", detail: "Regional licensing ingestion, AWS S3 evidence and file storage, payment providers, maps, and lifecycle communications." },
    ],
    challenges: [
      { title: "Business-specific billing", challenge: "An operator may manage several businesses.", solution: "Associated subscriptions with the selected business and aligned billing, settings, and catalog screens across clients.", outcome: "Each business can have its own subscription and billing context." },
      { title: "Regional licensing imports", challenge: "Source formats and availability differ by jurisdiction.", solution: "Added source-specific validation, snapshots, resumable jobs, and manual-upload states.", outcome: "Administrators can track import progress and handle source failures." },
      { title: "Map and list synchronization", challenge: "Map browsing and result updates need predictable behavior.", solution: "Added explicit area search, cursor pagination, stable identifiers, and synchronized selection.", outcome: "Users can navigate results and map interactions while preserving discovery state." },
    ],
    integrations: [
      { name: "Authorize.Net", detail: "Hosted checkout, subscription management, payment tracking, and verified webhooks." },
      { name: "Apple purchases & RevenueCat", detail: "Purchase verification, restoration, paywall flows, and entitlement updates." },
      { name: "Google Maps & Firebase", detail: "Map loading and interactions, mobile markers, and integration configuration." },
      { name: "AWS S3", detail: "Administrative uploads and private supporting evidence." },
      { name: "HubSpot & email", detail: "Contact synchronization and lifecycle emails for claim and plan events." },
    ],
    stack: [
      { label: "Mobile", skills: [{ name: "React Native", icon: "react" }, { name: "TypeScript", icon: "typescript" }, { name: "React Navigation" }, { name: "TanStack Query" }, { name: "Redux Toolkit" }] },
      { label: "Web", skills: [{ name: "React", icon: "react" }, { name: "Vite" }, { name: "Tailwind CSS" }, { name: "Ant Design" }] },
      { label: "Backend and data", skills: [{ name: "Node.js", icon: "nodedotjs" }, { name: "Express.js", icon: "express" }, { name: "MongoDB", icon: "mongodb" }, { name: "Mongoose" }, { name: "AWS S3" }] },
      { label: "Integrations", skills: [{ name: "Authorize.Net" }, { name: "RevenueCat" }, { name: "Google Maps" }, { name: "Firebase" }, { name: "HubSpot" }] },
    ],
    image: {
      src: "/images/canoja.webp",
      width: 1280,
      height: 865,
      alt: "Canoja’s public mobile preview showing discovery and licensing screens",
      caption: "Public product concept from Canoja.",
    },
  },
  {
    slug: "iou-marker",
    name: "IOU Marker",
    category: "Business platform",
    role: "iOS-focused Software Engineer",
    period: "Feb – Aug 2026",
    context: "My primary role was native iOS engineering in Swift and SwiftUI. I also contributed to backend services and web interfaces for agreements, repayment, disputes, notifications, and reporting.",
    tagline: "Digital agreements, invoicing, and payments in one workflow.",
    overview: "IOU Marker helps freelancers, agencies, and small businesses manage agreements through drafting, signing, invoicing, and payment. The wider product includes team workspaces, dispute management, and a reputation scoring system.",
    links: [
      { label: "Official website", url: "https://ioumarker.com/" },
      { label: "Web application", url: "https://app.ioumarker.com/" },
      { label: "App Store", url: "https://apps.apple.com/us/app/iou-marker/id6746040680" },
    ],
    status: "Available on iPhone and web",
    platforms: "iOS, web, backend",
    highlights: [
      { title: "Agreement lifecycle", detail: "Implemented template-driven letters of intent and NDAs, extended service and lending flows, and improved document review, signatures, and change previews." },
      { title: "Past Agreements Vault", detail: "Built native document intake, party selection, review, historical record detail, paginated browsing, and agreement archiving." },
      { title: "Lending, payments, and disputes", detail: "Connected mobile disbursement proof, repayment extensions, and dispute chat to backend tracking, participant notifications, and web support interfaces. Refined Stripe invoices and payment-sheet behavior." },
      { title: "Workspaces and linked identities", detail: "Implemented personal and team workspace context, signing roles, recipient selection, linked email handling, and identity-verification handoffs." },
      { title: "Analytics and Trust Score", detail: "Connected iOS journey events to backend aggregation and a web reporting dashboard. Implemented consent and indicators for Trust Score sharing." },
      { title: "Performance and reliability", detail: "Optimized agreement carousel rendering and cached document previews, refined pagination and refresh behavior, and addressed document comparisons, attachment handling, authentication, and notification navigation." },
    ],
    architecture: [
      { label: "iOS", detail: "SwiftUI feature modules with shared navigation, API and socket clients, WebKit, and PDF tooling." },
      { label: "Web", detail: "React and TypeScript interfaces for agreement workflows and administration." },
      { label: "Backend", detail: "Node.js and Express APIs, MongoDB and Mongoose, Socket.IO, and Redis-backed BullMQ workers." },
    ],
    challenges: [
      { title: "Consistent payment states", challenge: "Payment edits can affect invoices, transactions, and agreement milestones.", solution: "Updated backend payment handling and notification amounts to keep records aligned.", outcome: "Participants receive consistent payment information." },
      { title: "Timely chat and reminders", challenge: "Dispute and agreement conversations need fallback reminders.", solution: "Implemented delayed email digests that can be cancelled when messages are read, and scheduled lending reminders with BullMQ.", outcome: "Background work supports follow-up while avoiding unnecessary reminders." },
      { title: "Agreement journey tracking", challenge: "An interrupted workflow can later resume.", solution: "Instrumented client events and classified resumed and abandoned journeys in backend aggregation with regression coverage.", outcome: "Reporting distinguishes completed journeys from interruptions." },
    ],
    integrations: [
      { name: "Stripe", detail: "Native payment-sheet and role-aware invoice behavior." },
      { name: "Intercom", detail: "Support entry points, reply notifications, and backend webhook support." },
      { name: "AppsFlyer", detail: "Tracking permission prompts, attribution, and registration events on iOS." },
      { name: "Slack & WhatsApp", detail: "Dispute and signup notifications, plus a mobile assistant entry point." },
      { name: "Apple Sign In", detail: "Authentication fixes in the iOS client and backend." },
    ],
    stack: [
      { label: "Mobile", skills: [{ name: "Swift", icon: "swift" }, { name: "SwiftUI" }, { name: "WebKit" }, { name: "MarkdownUI" }] },
      { label: "Web", skills: [{ name: "React", icon: "react" }, { name: "TypeScript", icon: "typescript" }, { name: "Vite" }, { name: "Zustand" }] },
      { label: "Backend and data", skills: [{ name: "Node.js", icon: "nodedotjs" }, { name: "Express.js", icon: "express" }, { name: "MongoDB", icon: "mongodb" }, { name: "Redis", icon: "redis" }, { name: "BullMQ" }, { name: "Socket.IO", icon: "socketdotio" }] },
      { label: "Integrations", skills: [{ name: "Stripe", icon: "stripe" }, { name: "Intercom" }, { name: "AppsFlyer" }, { name: "Slack" }] },
    ],
    image: {
      src: "/images/iou-marker.webp",
      width: 1280,
      height: 844,
      alt: "IOU Marker’s public website showing the agreements and invoicing dashboard",
      caption: "Screenshot of the public IOU Marker website.",
    },
  },
];
