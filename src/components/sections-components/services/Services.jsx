import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Faq from "@/components/global-components/faq/Faq";
import Services from "@/components/global-components/services/Services";
import Technology from "@/components/global-components/technology/Technology";
const Service = () => (
  <>
    <Breadcrumb title="Services" subtitle="Explore my web and app development services, technical stack, and answers to common questions." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Services" }]} />
    <main><Services /><Technology /><Faq /></main>
  </>
);
export default Service;