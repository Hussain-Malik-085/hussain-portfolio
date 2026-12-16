import { ArrowUpRight, CodeXml, Linkedin, Mail, MapPin } from "lucide-react";
import { Availability, PageHeading, ResumeLink } from "@/components/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/portfolio";

const description = "Get in touch about remote full-time roles, freelance projects, or collaborations.";
export const metadata = pageMetadata("Contact", description, "/contact");

export default function ContactPage() {
  const channels = [
    { name: "Email", href: profile.email ? `mailto:${profile.email}` : null, detail: profile.email, Icon: Mail },
    { name: "GitHub", href: profile.github, detail: "View profile", Icon: CodeXml },
    { name: "LinkedIn", href: profile.linkedin, detail: "View profile", Icon: Linkedin },
  ];
  return (
    <div className="shell inner-page">
      <PageHeading label="Contact" title="Let’s talk." description={description} />
      <div className="contact-layout">
        <div className="contact-summary"><Availability /><h2>{profile.name}</h2><p>{profile.title}</p><span className="location"><MapPin size={16} aria-hidden="true" /> {profile.location}</span><ResumeLink /></div>
        <ul className="contact-list">
          {channels.map(({ name, href, detail, Icon }) => (
            <li key={name}>
              {href ? (
                <a className="contact-row" href={href}><Icon size={21} aria-hidden="true" /><span><strong>{name}</strong><small>{detail}</small></span><ArrowUpRight size={18} aria-hidden="true" /></a>
              ) : (
                <div className="contact-row"><Icon size={21} aria-hidden="true" /><span><strong>{name}</strong><small>{name === "Email" ? "Address pending" : "Profile link pending"}</small></span></div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
