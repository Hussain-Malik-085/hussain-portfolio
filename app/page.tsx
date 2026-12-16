import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Availability, Portrait, ProjectGrid, ResumeLink } from "@/components/portfolio";
import { profile, projects } from "@/lib/portfolio";

export default function Home() {
  return (
    <div className="shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Availability />
          <h1 id="hero-title">{profile.firstName} <em>{profile.lastName}</em><span className="hero-period">.</span></h1>
          <p className="hero-role">{profile.title}</p>
          <p className="intro">{profile.introduction}</p>
          <div className="actions">
            <Link href="/work" className="button button-primary">Explore my work <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <ResumeLink />
          </div>
        </div>
        <Portrait />
      </section>
      <section className="section work-section" aria-labelledby="selected-title">
        <div className="section-heading">
          <div><span className="eyebrow"><i /> Portfolio</span><h2 id="selected-title">Selected <em>work.</em></h2></div>
          <Link href="/work" className="text-link">All projects <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ProjectGrid projects={projects} />
      </section>
      <section className="section home-about" aria-labelledby="about-title">
        <div><span className="eyebrow"><i /> About</span><h2 id="about-title">A little about <em>me.</em></h2></div>
        <div><p>{profile.bio}</p><span className="location"><MapPin size={16} aria-hidden="true" /> {profile.location}</span><Link href="/about" className="text-link">More about me <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </section>
    </div>
  );
}
