import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";
import { profile, type Project, type Skill } from "@/lib/portfolio";

export function Portrait({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="portrait">
      <Image src={profile.portrait.src} alt={profile.portrait.alt} width={900} height={900} sizes={compact ? "196px" : "(max-width: 365px) 90vw, 320px"} />
    </figure>
  );
}

export function ResumeLink({ tile = false }: { tile?: boolean }) {
  return (
    <a className={tile ? "tile-resume text-link" : "button button-outline"} download="Muhammad_Hussain_Malik_Resume.pdf" href={profile.resume}>
      <span>Download Resume</span>
      <ArrowDownToLine size={17} aria-hidden="true" />
    </a>
  );
}

export function PageHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <header className="page-heading"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{description}</p></header>;
}

export function ProjectMedia({ project, detail = false }: { project: Project; detail?: boolean }) {
  const image = project.image;
  return (
    <div className={detail ? "project-media project-media-detail" : "project-media"}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        preload={detail}
        sizes={detail ? "(max-width: 740px) 92vw, 580px" : "(max-width: 600px) 92vw, 480px"}
      />
    </div>
  );
}

export function SkillList({ skills, compact = false }: { skills: Skill[]; compact?: boolean }) {
  return (
    <ul className={compact ? "technology-list technology-list-compact" : "technology-list"}>
      {skills.map(({ name, icon }) => (
        <li key={name}>
          {icon && <Image className="technology-icon" src={`/images/tech/${icon}.svg`} alt="" width={16} height={16} unoptimized />}
          {name}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project, home = false }: { project: Project; home?: boolean }) {
  const caseStudyUrl = `/work/${project.slug}`;
  const publicLinks = project.links.map(({ label, url }) => ({
    label: label === "Official website" ? "Website" : label === "Web application" ? "Web App" : label,
    url,
  }));
  if (project.operatorUrl) publicLinks.push({ label: "Canoja Operators", url: project.operatorUrl });
  const details = (
    <>
      <h2>{project.name}</h2>
      <p className="project-role">{project.role}</p>
      <p>{project.tagline}</p>
    </>
  );
  const caseStudyLabel = (
    <>View Case Study <ArrowUpRight className="action-arrow" size={16} aria-hidden="true" /></>
  );

  const projectLinks = (
    <div className="project-links" role="group" aria-label={`${project.name} links`}>
      {publicLinks.map(({ label, url }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name}: ${label} (opens in a new tab)`}>
          {label} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
      <Link href={caseStudyUrl} className="project-action" aria-label={`View ${project.name} case study`}>
        {caseStudyLabel}
      </Link>
    </div>
  );

  return (
    <article className="tile project-card">
      {home ? (
        <div className="home-project-card-content">
          <Link href={caseStudyUrl} className="home-project-preview">
            <ProjectMedia project={project} />
            <div className="project-info">{details}</div>
          </Link>
          {projectLinks}
        </div>
      ) : (
        <div className="project-card-content">
          <ProjectMedia project={project} />
          <div className="project-info">
            {details}
            <SkillList skills={project.stack.slice(0, 2).flatMap(({ skills }) => skills).slice(0, 4)} compact />
            {projectLinks}
          </div>
        </div>
      )}
    </article>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <section className="project-grid" aria-label="Projects">
      {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer shell">
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span><MapPin size={14} aria-hidden="true" /> {profile.location}</span>
        <div>
          {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>}
          {profile.email && <a href={`mailto:${profile.email}`}>Email <ArrowUpRight size={13} aria-hidden="true" /></a>}
          <Link href="/contact">Contact <ArrowUpRight size={13} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
