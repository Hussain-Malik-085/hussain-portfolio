import { PageHeading, ProjectGrid } from "@/components/portfolio";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/portfolio";
import styles from "./work.module.css";

const description = "Two case studies in discovery, digital agreements, and payments.";
export const metadata = pageMetadata("Work", description, "/work");

export default function WorkPage() {
  return (
    <div className={`shell inner-page ${styles.page}`}>
      <PageHeading label="Portfolio" title="Selected work." description={description} />
      <ProjectGrid projects={projects} />
    </div>
  );
}
