import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Portrait, ResumeLink, SkillList } from "@/components/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { experience, profile, skillGroups } from "@/lib/portfolio";
import styles from "./about.module.css";

export const metadata = pageMetadata("About", profile.bio, "/about");

const journeyProjects = [
  {
    slug: "canoja",
    title: "Canoja — Full-Stack Developer",
    description: "I work across Canoja’s mobile app, web platform, backend, and admin panel. My work includes location-based business and product discovery, business profile and catalog management, interactive maps, advanced search and filtering, and large-scale data exports. I also work on subscription and payment systems using Authorize.net for web, In-App Purchases for iOS, and Google Play Billing for Android.",
  },
  {
    slug: "iou-marker",
    title: "IOU Marker — iOS & Full-Stack Developer",
    description: "My primary role involved developing the native iOS application using Swift and SwiftUI. I worked on digital agreements, document signing, UI animations, lending and borrowing workflows, business workspaces, Stripe payments, and dispute management. I also contributed to backend APIs, real-time messaging, automated reminders, and web analytics dashboards.",
  },
];

export default function AboutPage() {
  return (
    <div className={`shell inner-page ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.intro}>
          <h1 id="about-title">{profile.name}</h1>
          <p className={styles.role}>{profile.homepageTitle}</p>
          <p className={styles.lead}>I started by building native iOS apps. Now I work across mobile, web, and backend, whether that means making an agreement easier to sign or helping someone find a product near them.</p>
          <div className={styles.actions}>
            <ResumeLink />
            <Link href="/work" className={styles.secondary}>View my work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className={styles.portrait}>
          <Portrait />
          <p><MapPin size={14} aria-hidden="true" /> Based in {profile.location}</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="journey-heading">
        <header className={styles.sectionHeader}>
          <h2 id="journey-heading">Professional Journey</h2>
        </header>
        <ol className={styles.journey}>
          <li className={styles.entry}>
            <div className={styles.entryHeader}>
              <h3>{experience.role} at {experience.company}.</h3>
              <p className={styles.date}>{experience.period}</p>
            </div>
            <p className={styles.description}>I work across mobile, web, and backend development, taking features from initial requirements to production. I also handle third-party integrations, payment systems, and the complete app publishing process, from setting up App Store Connect and Google Play Console to managing submissions, approvals, and releases.</p>
            <ul className={styles.projects} aria-label="Related case studies">
              {journeyProjects.map(({ slug, title, description }) => (
                <li key={slug}>
                  <h4 className={styles.projectTitle}><Link href={`/work/${slug}`}>{title}</Link></h4>
                  <p className={styles.description}>{description}</p>
                </li>
              ))}
            </ul>
          </li>
          <li className={styles.entry}>
            <div className={styles.entryHeader}>
              <h3>{profile.education.degree}.</h3>
              <p className={styles.date}>{profile.education.period}</p>
            </div>
            <p className={styles.institution}>{profile.education.institution}, {profile.education.campus}</p>
            <p className={styles.description}>Studied software and hardware engineering, with hands-on experience in programming, embedded systems, microcontrollers, and IoT. Worked on projects that connected hardware devices with mobile applications and backend systems.</p>
          </li>
        </ol>
      </section>

      <section className={styles.section} id="technical-expertise" aria-labelledby="skills-heading">
        <header className={styles.sectionHeader}>
          <h2 id="skills-heading">Technical expertise</h2>
        </header>
        <div className={styles.skills}>
          {skillGroups.map(({ label, skills }) => (
            <div className={styles.skillRow} key={label}>
              <h3>{label}</h3>
              <SkillList skills={skills} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
