import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, MapPin, UserRound } from "lucide-react";
import { profile, type Project } from "@/lib/portfolio";

export function Availability() {
  return <span className="availability"><span aria-hidden="true" />{profile.availability}</span>;
}

export function Portrait() {
  return (
    <figure className="portrait">
      {profile.portrait ? (
        <Image src={profile.portrait.src} alt={profile.portrait.alt} fill sizes="(max-width: 750px) 90vw, 400px" preload />
      ) : (
        <>
          <div className="portrait-art" aria-hidden="true">
            <span className="portrait-orbit" />
            <span className="portrait-initials">{profile.initials}</span>
          </div>
          <figcaption><UserRound size={14} aria-hidden="true" /> Profile photo pending</figcaption>
        </>
      )}
    </figure>
  );
}

export function ResumeLink() {
  return <a className="button button-outline" download href={profile.resume ?? "/resume"}>{profile.resume ? "Download résumé" : "Download résumé preview"} <ArrowDownToLine size={17} aria-hidden="true" /></a>;
}

export function PageHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <header className="page-heading"><span className="eyebrow"><i />{label}</span><h1>{title}</h1><p>{description}</p></header>;
}

export function ProjectMedia({ project, detail = false }: { project: Project; detail?: boolean }) {
  const image = project.image;
  return (
    <div className={`project-media project-media-${project.slug}`}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill preload={detail} sizes={detail ? "(max-width: 1200px) 92vw, 1120px" : "(max-width: 750px) 90vw, 550px"} />
      ) : (
        <div className="media-placeholder"><span>{project.name}</span><small>Project screenshot pending</small></div>
      )}
    </div>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article key={project.slug} className="project-card">
          <Link href={`/work/${project.slug}`}>
            <ProjectMedia project={project} />
            <div className="project-info">
              <div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.tagline}</p></div>
              <span className="round-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main"><div><Availability /><h2>Let’s work together.</h2></div><Link href="/contact" className="button button-primary">Get in touch <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span><MapPin size={14} aria-hidden="true" /> {profile.location}</span>
          <div>
            {profile.github && <a href={profile.github}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>}
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>}
            {profile.email && <a href={`mailto:${profile.email}`}>Email <ArrowUpRight size={13} aria-hidden="true" /></a>}
          </div>
        </div>
      </div>
    </footer>
  );
}
