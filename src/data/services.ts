export type ServiceTag = "historic-restoration" | "additions" | "interior-remodels";

export interface Service {
  title: string;
  tag: ServiceTag;
  description: string;
  icon: "manor" | "crane" | "window" | "sofa";
}

export const services: Service[] = [
  {
    title: "Historic Restoration",
    tag: "historic-restoration",
    description:
      "Exteriors, porches and decks brought back to how they were built: custom-milled cypress siding, rebuilt columns and railings, and modern materials where they make the work last longer.",
    icon: "manor",
  },
  {
    title: "Additions",
    tag: "additions",
    description:
      "Bedrooms, dens and sunrooms that match the existing house, from the brick and eaves to the roofline, so the new work looks like it was always there.",
    icon: "crane",
  },
  {
    title: "Interior Remodels",
    tag: "interior-remodels",
    description:
      "Bathrooms, guest houses, offices and whole-house remodels, built with period-appropriate detail and finishes made to last.",
    icon: "sofa",
  },
];

export const serviceLabel: Record<ServiceTag, string> = {
  "historic-restoration": "Historic Restoration",
  additions: "Additions",
  "interior-remodels": "Interior Remodels",
};
