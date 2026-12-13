import Animation from "@/components/global-components/Animation";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Faq from "@/components/global-components/faq/Faq";
import Contact from "@/components/global-components/contact/Contact";
const Service = () => (
  <>
    <Animation><Breadcrumb title="Services" subtitle="Explore my web and app development services, technical stack, and answers to common questions." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Services" }]} /></Animation>
    <main><Animation><Contact /></Animation><Animation delay={0.08}><Faq /></Animation></main>
  </>
);
export default Service;