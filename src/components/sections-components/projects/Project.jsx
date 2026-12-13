import Animation from "@/components/global-components/Animation";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Faq from "@/components/global-components/faq/Faq";
import Project from "@/components/global-components/project/Project";
import Technology from "@/components/global-components/technology/Technology";
import Contact from "@/components/global-components/contact/Contact";
const Projects = () => (
  <>
    <Animation><Breadcrumb title="Projects" subtitle="Explore my web and app development projects, technical stack, and answers to common questions." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Projects" }]} /></Animation>
    <main><Animation><Project /></Animation><Animation delay={0.06}><Technology /></Animation><Animation delay={0.12}><Faq /></Animation><Animation delay={0.18}><Contact /></Animation></main>
  </>
);
export default Projects;