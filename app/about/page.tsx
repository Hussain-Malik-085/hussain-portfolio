import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Availability, PageHeading, Portrait, ResumeLink, SkillList } from "@/components/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { experience, profile, projects, skillGroups } from "@/lib/portfolio";

export const metadata = pageMetadata("About", profile.bio, "/about");

export default function AboutPage() {
  return (
    <div className="shell inner-page about-page">
      <section className="about-layout" aria-label="About Hussain Malik">
        <div className="about-details">
          <PageHeading label="About" title={profile.name} description={profile.title} />
          <p className="lead">{profile.bio}</p>
          <div className="about-meta">
            <span className="location"><MapPin size={15} aria-hidden="true" /> {profile.location}</span>
            <Availability />
          </div>
          <ResumeLink />
        </div>
        <Portrait />
      </section>

      <section className="about-section reveal-section" aria-labelledby="journey-heading">
        <h2 id="journey-heading">Professional journey</h2>
        <ol className="timeline">
          <li>
            <span className="eyebrow">{experience.period}</span>
            <div>
              <h3>{experience.role} at {experience.company}</h3>
              <p>{experience.summary}</p>
              <p className="engineering-note">At IOU Marker I developed native agreement and payment workflows and contributed to backend and web features. At Canoja I built map and tile discovery, product management, billing, and administrative workflows across mobile, web, and backend.</p>
              <ul className="experience-projects">
                {projects.map(({ slug, name, role }) => (
                  <li key={slug}><Link href={`/work/${slug}`}><strong>{name}</strong><span>{role}</span><ArrowUpRight size={14} aria-hidden="true" /></Link></li>
                ))}
              </ul>
            </div>
          </li>
          <li className="timeline-education">
            <span className="eyebrow">{profile.education.period}</span>
            <div>
              <h3>{profile.education.degree}</h3>
              <p>{profile.education.institution}, {profile.education.campus}</p>
              <p className="engineering-note">Studying computer engineering taught me to look beyond the app itself. I bring that perspective to embedded programming, microcontroller integration, and connected devices.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="about-section reveal-section" id="technical-expertise" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Technical expertise</h2>
        <div className="expertise-groups">
          {skillGroups.map(({ label, skills }) => (
            <div key={label}><h3>{label}</h3><SkillList skills={skills} /></div>
          ))}
        </div>
      </section>

    </div>
  );
}
