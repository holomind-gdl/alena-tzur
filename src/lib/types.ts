export interface Stat {
  value: string;
  label: string;
}

export interface ImageWithAlt {
  url?: string;
  alt?: string;
}

export interface Course {
  name: string;
  headline?: string;
  subtitle: string;
  description: string;
  price: string;
  oldPrice?: string;
  stats: Stat[];
}

export interface CourseModule {
  id: number;
  title: string;
  lessons: number;
  description: string;
  topics: string[];
  image?: ImageWithAlt | null;
}

export interface Instructor {
  name: string;
  title: string;
  bio: string;
  credentials: string[];
  stats: Stat[];
  image?: ImageWithAlt | null;
}

export interface StudentResult {
  name: string;
  before: string;
  after: string;
  timeline: string;
  quote: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  oldPrice?: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface HotStoneBenefit {
  icon: "relax" | "circulation" | "lifting";
  title: string;
  text: string;
}

export interface HotStoneCourse {
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string[];
  program: string[];
  audience: string;
  benefits: HotStoneBenefit[];
  price: string;
  priceLabel: string;
  note: string;
  cta: string;
  footer: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SiteSettings {
  brand: string;
  email: string;
  phone: string;
  location: string;
  navLinks: NavLink[];
}
