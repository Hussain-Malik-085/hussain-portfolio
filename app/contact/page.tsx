import { ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { ResumeLink } from "@/components/portfolio";
import { CopyEmail } from "@/components/copy-email";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/portfolio";
import styles from "./contact.module.css";

const description = "Tell me what you’re building, or reach out about a role or freelance project.";
export const metadata = pageMetadata("Contact", description, "/contact");

const profiles = [
  { name: "WhatsApp", href: `https://wa.me/${profile.whatsapp.slice(1)}`, detail: profile.whatsapp, Icon: MessageCircle },
  { name: "GitHub", href: profile.github, detail: "Hussain-Malik-085", Icon: Github },
  { name: "LinkedIn", href: profile.linkedin, detail: "hussain-ce", Icon: Linkedin },
];

export default function ContactPage() {
  return (
    <div className={`shell ${styles.page}`}>
      <div className={styles.layout}>
        <header className={styles.intro}>
          <h1>Let’s talk.</h1>
          <p>{description}</p>
          <div className={styles.meta}>
            <span><MapPin size={15} aria-hidden="true" /> Based in {profile.location}</span>
            <ResumeLink />
          </div>
        </header>

        <section className={styles.methods} aria-labelledby="contact-methods">
          <h2 id="contact-methods">Get in touch</h2>
          <ul className={styles.list}>
            <li className={styles.email}>
              <a className={styles.methodLink} href={`mailto:${profile.email}`}>
                <Mail size={19} aria-hidden="true" />
                <span><strong>Send an email</strong><small>{profile.email}</small></span>
              </a>
              <CopyEmail email={profile.email} />
            </li>
            {profiles.map(({ name, href, detail, Icon }) => (
              <li key={name}>
                <a className={styles.methodLink} href={href} target="_blank" rel="noopener noreferrer">
                  <Icon size={19} aria-hidden="true" />
                  <span><strong>{name}</strong><small>{detail}</small></span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
