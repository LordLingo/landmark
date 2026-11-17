import {
  celinaFrontYardPage,
  celinaLandscapeDesignPage,
} from "../celina-seo-page-data";
import { celinaPage } from "../location-page-data";
import { buildServiceMetadata, services } from "../service-data";
import ServicePage from "../service-page";
import { landscapeDesignPage } from "../seo-page-data";

export const metadata = buildServiceMetadata(celinaLandscapeDesignPage);

const relatedPages = [
  celinaPage,
  celinaFrontYardPage,
  landscapeDesignPage,
  services.drainage,
  services.lighting,
];

export default function CelinaLandscapeDesignPage() {
  return (
    <ServicePage
      service={celinaLandscapeDesignPage}
      relatedServices={relatedPages}
      areaServed={["Celina"]}
      faqTitle="Questions Celina homeowners ask about landscape design."
      relatedEyebrow="Plan the Celina property"
      relatedTitle="Choose the right first project."
      projectCaption="Celina landscape-design inspiration"
    />
  );
}
