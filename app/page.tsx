import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Availability, Portrait, ProjectCard, ResumeLink, SkillList } from "@/components/portfolio";
import { experience, coreSkills, profile, projects } from "@/lib/portfolio";

const channels = [
  { name: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { name: "GitHub", href: profile.github, Icon: Github },
  { name: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Home() {
  return (
    <div className="shell bento">
      <section className="tile tile-intro" aria-labelledby="home-title">
        <div className="intro-top">
          <div className="identity"><h1 id="home-title">Hi, I’m {profile.name}.</h1><p>{profile.title}</p></div>
          <Availability />
        </div>
        <p className="intro-headline">{profile.homepageHeadline}</p>
        <p className="intro-copy">{profile.homepageIntro}</p>
      </section>
      <div className="tile-portrait"><Portrait compact /></div>
      {projects.map((project) => <ProjectCard key={project.slug} project={project} home />)}
      <section className="tile tile-stack" aria-labelledby="stack-title">
        <div className="tile-heading">
          <h2 id="stack-title">Core Technologies</h2>
          <Link href="/about#technical-expertise" className="skills-link">All skills <ArrowUpRight className="action-arrow" size={14} aria-hidden="true" /></Link>
        </div>
        <SkillList skills={coreSkills} compact />
      </section>
      <section className="tile tile-social" aria-labelledby="social-title">
        <h2 id="social-title">Find me online</h2>
        <ul className="social-list">
          {channels.map(({ name, href, Icon }) => (
            <li key={name}>
              <a href={href} target={name === "Email" ? undefined : "_blank"} rel={name === "Email" ? undefined : "noopener noreferrer"}><Icon size={20} aria-hidden="true" /><span>{name}</span></a>
            </li>
          ))}
        </ul>
      </section>
      <section className="tile tile-experience">
        <Link href="/about" className="tile-action">
          <div><h2>{experience.role} at {experience.company}</h2><p>Native iOS, cross-platform development, web interfaces, and backend integrations.</p></div>
          <ArrowUpRight className="action-arrow" size={17} aria-hidden="true" />
        </Link>
      </section>
      <ResumeLink tile />
      <section className="tile tile-contact">
        <Link href="/contact" className="tile-action">
          <div><h2>Let’s build something together.</h2><p>{profile.workTypes}.</p></div>
          <span className="round-arrow"><ArrowUpRight className="action-arrow" size={19} aria-hidden="true" /></span>
        </Link>
      </section>
    </div>
  );
}
