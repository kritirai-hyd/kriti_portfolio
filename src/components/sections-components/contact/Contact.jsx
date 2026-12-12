import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Faq from "@/components/global-components/faq/Faq";
import Contact from "@/components/global-components/contact/Contact";
const Service = () => (
  <>
    <Breadcrumb title="Services" subtitle="Explore my web and app development services, technical stack, and answers to common questions." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Services" }]} />
    <main><Contact /><Faq /></main>
  </>
);
export default Service;