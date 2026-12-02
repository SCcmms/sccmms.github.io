export type CaseStudyType = {
  title: string;
  subtitle?: string;
  href: string;
  img?: string;
  note?: string;
  order: number;
  cta?: { text: string; label: string; href: string };
};
