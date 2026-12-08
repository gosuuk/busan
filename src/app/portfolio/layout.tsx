import { projects } from "./data";
import Workspace from "./workspace";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Workspace pages={projects.map(({ slug, title }) => ({ slug, title }))}>{children}</Workspace>;
}
