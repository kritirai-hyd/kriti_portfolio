import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Faq from "@/components/global-components/faq/Faq";
import Project from "@/components/global-components/project/Project";
import Technology from "@/components/global-components/technology/Technology";
import Contact from "@/components/global-components/contact/Contact";
const Projects = () => (
  <>
    <Breadcrumb
      title="Projects"
      subtitle="Explore my web and app development projects, technical stack, and answers to common questions."
      breadcrumbs={[{ label: "Home", link: "/" }, { label: "Projects" }]}
    />
    <main>
      <Project />
      <Technology />   <Faq />
      <Contact />
   
    </main>
  </>
);
export default Projects;