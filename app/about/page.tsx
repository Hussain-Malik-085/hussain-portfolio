import { GraduationCap, MapPin } from "lucide-react";
import { Availability, PageHeading, Portrait, ResumeLink } from "@/components/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/portfolio";

export const metadata = pageMetadata("About", profile.bio, "/about");

export default function AboutPage() {
  return (
    <div className="shell inner-page">
      <PageHeading label="About" title={profile.name} description={profile.title} />
      <section className="about-layout" aria-label="Background and availability">
        <Portrait />
        <div className="about-details">
          <Availability />
          <p className="lead">{profile.bio}</p>
          <dl className="detail-list">
            <div><dt><GraduationCap size={19} aria-hidden="true" /> Education</dt><dd>{profile.education.degree}<br /><span>{profile.education.institution}, {profile.education.campus}</span></dd></div>
            <div><dt><MapPin size={19} aria-hidden="true" /> Location</dt><dd>{profile.location}<br /><span>{profile.workTypes}</span></dd></div>
          </dl>
          <ResumeLink />
        </div>
      </section>
    </div>
  );
}
