type ImageAsset = { src: string; alt: string; caption?: string };

export const profile = {
  firstName: "Hussain",
  lastName: "Malik",
  initials: "HM",
  name: "Hussain Malik",
  title: "Full-Stack & Mobile Application Developer",
  location: "Pakistan",
  availability: "Open to remote work",
  workTypes: "Full-time and freelance",
  education: {
    degree: "BS Computer Engineering",
    institution: "COMSATS University Islamabad",
    campus: "Lahore Campus",
  },
  introduction: "I build web and mobile applications. Based in Pakistan, I’m open to remote full-time and freelance opportunities.",
  bio: "I’m a full-stack and mobile application developer based in Pakistan. My background in computer engineering gives me a foundation for working across software and hardware.",
  email: null as string | null, // Add your professional email address.
  github: null as string | null, // Add the full GitHub profile URL.
  linkedin: null as string | null, // Add the full LinkedIn profile URL.
  portrait: null as ImageAsset | null, // Add your portrait under public/images.
  resume: null as string | null, // Add a PDF under public and set its path, e.g. /hussain-malik-resume.pdf.
  siteUrl: process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  website?: string;
  image?: ImageAsset;
  individual?: string[];
  team?: string[];
};

export const projects: Project[] = [
  {
    slug: "canoja",
    name: "Canoja",
    category: "Discovery platform",
    tagline: "Cannabis discovery and public licensing information.",
    overview: "Canoja is developing a platform for adult consumers, operators, and partners. Its initial focus is discovery and access to published licensing information. The product is currently in pre-launch.",
    website: "https://canoja.com/",
    image: {
      src: "/images/canoja.webp",
      alt: "Canoja’s public mobile preview showing discovery and licensing screens",
      caption: "Public product concept from Canoja.",
    },
  },
  {
    slug: "iou-marker",
    name: "IOU Marker",
    category: "Business platform",
    tagline: "Digital agreements, invoicing, and payments in one workflow.",
    overview: "IOU Marker helps freelancers, agencies, and small businesses create digital agreements, automate invoicing, and track payments. Its public product site also describes AI-assisted templates and a professional reputation score.",
    website: "https://www.ioumarker.com/",
    image: {
      src: "/images/iou-marker.webp",
      alt: "IOU Marker’s public website showing the agreements and invoicing dashboard",
      caption: "Screenshot of the public IOU Marker website.",
    },
  },
  {
    slug: "sharego",
    name: "ShareGo",
    category: "Mobility platform",
    tagline: "Ride-sharing with hardware-based driver verification.",
    overview: "ShareGo is a ride-sharing platform that uses hardware as part of driver verification.",
    // Add an approved project screenshot and a public project URL when available.
  },
];

// Populate individual and team on each project with verified contributions.
