import { profile, projects } from "@/lib/portfolio";

export const dynamic = "force-static";

export function GET() {
  const text = [
    "RÉSUMÉ PREVIEW",
    `${profile.name} | ${profile.title}`,
    `${profile.location} | ${profile.availability} | ${profile.workTypes}`,
    profile.email ? `Email: ${profile.email}` : "Email: [pending]",
    "",
    "EDUCATION",
    profile.education.degree,
    `${profile.education.institution}, ${profile.education.campus}`,
    "",
    "SELECTED PROJECTS",
    ...projects.map((project) => `${project.name} — ${project.tagline}`),
  ].join("\n");

  return new Response(text + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": "attachment; filename=hussain-malik-resume-preview.txt",
      "X-Robots-Tag": "noindex",
    },
  });
}
