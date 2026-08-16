export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
  badge?: string;
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: "food" | "interior" | "chef" | "customers" | "exterior";
};

export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar?: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type Category = {
  id: string;
  name: string;
};
