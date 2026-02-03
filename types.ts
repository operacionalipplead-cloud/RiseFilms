export interface Project {
  name: string;
  client: string;
  image: string;
}

export interface ServiceItem {
  title: string;
  desc: string;
  videoPreview?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  text: string;
}

export interface FAQItem {
  q: string;
  a: string;
}
