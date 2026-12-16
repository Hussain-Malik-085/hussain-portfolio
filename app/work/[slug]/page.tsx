import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeading, ProjectMedia } from "@/components/portfolio";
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

function Contribution({ title, items }: { title: string; items?: string[] }) {
  return (
    <section className="contribution">
      <h2>{title}</h2>
      {items?.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="pending">Contribution details pending.</p>}
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <article className="shell inner-page case-study">
      <Link href="/work" className="text-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
      <PageHeading label={project.category} title={project.name} description={project.tagline} />
      {project.website && <a href={project.website} className="button button-outline">View product website <ArrowUpRight size={17} aria-hidden="true" /></a>}
      <figure className="case-image">
        <ProjectMedia project={project} detail />
        {project.image?.caption && <figcaption>{project.image.caption}</figcaption>}
      </figure>
      <section className="case-overview"><h2>Project overview</h2><p>{project.overview}</p></section>
      <div className="contributions">
        <Contribution title="My individual contributions" items={project.individual} />
        <Contribution title="Collaborative team work" items={project.team} />
      </div>
      <Link className="next-project" href={`/work/${nextProject.slug}`}>
        <div><span className="eyebrow">Next project</span><strong>{nextProject.name}</strong></div>
        <span className="round-arrow"><ArrowRight size={21} aria-hidden="true" /></span>
      </Link>
    </article>
  );
}
