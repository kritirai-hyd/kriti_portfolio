import Animation from "@/components/global-components/Animation";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Technology from "@/components/global-components/technology/Technology";
import Project from "@/components/global-components/project/Project";
import Education from "@/components/global-components/education/Education";
import Contact from "@/components/global-components/contact/Contact";
import Certificate from "@/components/global-components/certificate/Certificate";
import Faq from "@/components/global-components/faq/Faq";
const About = () => (
  <>
    <Animation><Breadcrumb title="About Me" subtitle="Explore my projects, technical stack, academic journey, certifications, and answers to common questions." breadcrumbs={[{ label: "Home", link: "/" }, { label: "About" }]} /></Animation>
    <main><Animation><Project /></Animation><Animation><Technology /></Animation><Animation><Education /></Animation><Animation><Certificate /></Animation><Animation><Faq /></Animation><Animation><Contact /></Animation></main>
  </>
);
export default About;