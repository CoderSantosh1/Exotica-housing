import ProjectPage from "@/components/sections/ProjectPage";
import { projectMetadata } from "@/lib/metadata";

export const metadata = projectMetadata("fresco");

export default function Page() {
  return <ProjectPage slug="fresco" />;
}
