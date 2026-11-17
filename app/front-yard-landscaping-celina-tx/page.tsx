import {
  celinaFrontYardPage,
  celinaLandscapeDesignPage,
} from "../celina-seo-page-data";
import { celinaPage } from "../location-page-data";
import { buildServiceMetadata, services } from "../service-data";
import ServicePage from "../service-page";

export const metadata = buildServiceMetadata(celinaFrontYardPage);

const relatedPages = [
  celinaPage,
  celinaLandscapeDesignPage,
  services.flowerBeds,
  services.stone,
  services.lighting,
];

export default function CelinaFrontYardLandscapingPage() {
  return (
    <ServicePage
      service={celinaFrontYardPage}
      relatedServices={relatedPages}
      areaServed={["Celina"]}
      faqTitle="Questions Celina homeowners ask about front-yard landscaping."
      relatedEyebrow="Continue the Celina landscape plan"
      relatedTitle="Connect the arrival to the whole property."
      projectCaption="Celina front-yard inspiration"
    />
  );
}
