
export interface FAQItem {
  question: string;
  answer: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

export interface Spec {
  label: string;
  value: string;
  unit: string;
}
