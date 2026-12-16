import Link from "next/link";
import { PageHeading } from "@/components/portfolio";

export default function NotFound() {
  return <div className="shell inner-page"><PageHeading label="404" title="Page not found." description="The address may have changed." /><Link className="button button-primary" href="/">Back to home</Link></div>;
}
