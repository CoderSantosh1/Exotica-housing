import ProjectPage from "@/components/sections/ProjectPage";
import { projectMetadata } from "@/lib/projects";

export const metadata = projectMetadata("dreamville");

export default function Page() {
  return <ProjectPage slug="dreamville" />;
}
