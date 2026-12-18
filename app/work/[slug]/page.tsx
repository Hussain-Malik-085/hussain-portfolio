import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { PageHeading, ProjectMedia, SkillList } from "@/components/portfolio";
import { CanojaDiscovery } from "@/components/canoja-discovery";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.tagline, `/work/${slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects.find((item) => item.slug !== slug);

  return (
    <article className="shell inner-page case-study">
      <Link href="/work" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> Back to Work</Link>
      <div className="case-header">
        <PageHeading label={project.category} title={project.name} description={slug === "canoja" ? "Keeping nearby results and the map in sync." : project.tagline} />
        <p className="case-byline"><strong>{project.role}</strong><span>{project.period}</span><span>{project.status}</span></p>
        <ul className="case-links" aria-label="Product links">
          {project.links.map(({ label, url }) => (
            <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-link">{label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>
          ))}
        </ul>
      </div>

      {slug === "canoja" && <CanojaDiscovery />}

      <section className="case-intro" aria-labelledby="case-overview">
        <div>
          <h2 id="case-overview">Project overview</h2>
          <p>{project.overview}</p>
          <h3>My role</h3>
          <p>{project.context}</p>
        </div>
        <figure className="case-image">
          <ProjectMedia project={project} detail />
          {project.image.caption && <figcaption>{project.image.caption}</figcaption>}
        </figure>
      </section>

      <section className="case-work" aria-labelledby="case-work">
        <h2 id="case-work">What I built</h2>
        <ul>
          {project.highlights.filter(({ title }) => slug !== "canoja" || title !== "Map and tile views").map(({ title, detail }) => (
            <li key={title}><h3>{title}</h3><p>{detail}</p></li>
          ))}
        </ul>
      </section>

      <details className="case-details">
        <summary>Technical details <ChevronDown size={17} aria-hidden="true" /></summary>
        <div className="case-details-content">
          <section>
            <h2>Architecture</h2>
            <dl>{project.architecture.map(({ label, detail }) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
          </section>
          <section>
            <h2>Engineering decisions</h2>
            {project.challenges.map(({ title, challenge, solution, outcome }) => (
              <div className="case-decision" key={title}><h3>{title}</h3><p>{challenge} {solution} {outcome}</p></div>
            ))}
          </section>
          <section>
            <h2>Integrations</h2>
            <dl>{project.integrations.map(({ name, detail }) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
          </section>
          <section>
            <h2>Project technology stack</h2>
            <dl>{project.stack.map(({ label, skills }) => <div key={label}><dt>{label}</dt><dd><SkillList skills={skills} /></dd></div>)}</dl>
          </section>
        </div>
      </details>

      {next && (
        <Link className="case-next" href={`/work/${next.slug}`}>
          <div><span className="eyebrow">Next case study</span><strong>{next.name}</strong></div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
