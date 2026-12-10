/** Dowell House through the years, in chronological order (files public/dowell-house/1.jpg → 5.jpg). */
export interface DowellSlide {
  src: string;
  era: string;
  caption: string;
}

export const dowellSlides: DowellSlide[] = [
  { src: "/dowell-house/1.jpg", era: "Victorian Origins", caption: "Built in the 1870s in the ornate, highly detailed Victorian style." },
  { src: "/dowell-house/2.jpg", era: "Victorian Grandeur", caption: "Bay windows, a striped awning and a full front porch." },
  { src: "/dowell-house/3.jpg", era: "1930s · Colonial Revival", caption: "Remodeled during the Depression into one of McKinney's few Colonial-style homes." },
  { src: "/dowell-house/4.jpg", era: "1974 · On Film", caption: "Weathered and overgrown, as it appeared in Benji." },
  { src: "/dowell-house/5.jpg", era: "2020 · Before Restoration", caption: "The house as Ian found it when he bought it, before work began." },
];
