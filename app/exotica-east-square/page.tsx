import ProjectPage from "@/components/sections/ProjectPage";
import { projectMetadata } from "@/lib/projects";

export const metadata = projectMetadata("exotica-east-square");

export default function Page() {
  return <ProjectPage slug="exotica-east-square" />;
}
