import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Availability, PageHeading, ResumeLink } from "@/components/portfolio";
import { CopyEmail } from "@/components/copy-email";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/portfolio";

const description = "Tell me what you’re building, or reach out about a remote full-time role or freelance project.";
export const metadata = pageMetadata("Contact", description, "/contact");

export default function ContactPage() {
  const channels = [
    { name: "GitHub", href: profile.github, detail: "Hussain-Malik-085", Icon: Github },
    { name: "LinkedIn", href: profile.linkedin, detail: "hussain-ce", Icon: Linkedin },
  ];

  return (
    <div className="shell inner-page contact-page">
      <div className="contact-layout">
        <div className="contact-summary">
          <PageHeading label="Contact" title="Let’s talk." description={description} />
          <div className="about-meta"><Availability /><span className="location"><MapPin size={15} aria-hidden="true" /> {profile.location}</span></div>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>Send an Email <ArrowUpRight size={16} aria-hidden="true" /></a>
            <ResumeLink />
          </div>
        </div>
        <ul className="contact-list" aria-label="Contact methods">
          <li className="contact-email">
            <a className="contact-row" href={`mailto:${profile.email}`}><Mail size={21} aria-hidden="true" /><span><strong>Email</strong><small>{profile.email}</small></span></a>
            <CopyEmail email={profile.email} />
          </li>
          {channels.map(({ name, href, detail, Icon }) => (
            <li key={name}><a className="contact-row" href={href} target="_blank" rel="noopener noreferrer"><Icon size={21} aria-hidden="true" /><span><strong>{name}</strong><small>{detail}</small></span><ArrowUpRight className="action-arrow" size={17} aria-hidden="true" /></a></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
