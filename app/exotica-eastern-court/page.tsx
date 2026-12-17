import ProjectPage from "@/components/sections/ProjectPage";
import { projectMetadata } from "@/lib/projects";

export const metadata = projectMetadata("exotica-eastern-court");

export default function Page() {
  return <ProjectPage slug="exotica-eastern-court" />;
}
