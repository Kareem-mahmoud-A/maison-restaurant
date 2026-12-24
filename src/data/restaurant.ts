import { Testimonial, FAQItem } from "@/types";
import { restaurantConfig } from "@/config/restaurant";

export const trustStats = [
  { value: "+10", label: "Years of excellence" },
  { value: "+50K", label: "Guests a year" },
  { value: "4.9/5", label: "Guest rating" },
  { value: "41", label: "Dishes on the menu" },
] as const;

export const aboutStory = {
  eyebrow: "Our story",
  title: "Since 2016, cooking that reaches the senses and stays in the memory",
  paragraphs: [
    "Maison began in 2016 with an ambitious idea: a new kind of fine hospitality, where an old palate meets modern technique in a warm room.",
    "Every day we choose the freshest seasonal produce and prepare it with care, so that a plate here is more than a meal. The evening is the point, not only the food.",
  ],
  highlights: [
    { title: "Fresh every day", desc: "Local and imported produce chosen each morning" },
    { title: "Cooked with craft", desc: "House recipes from an executive kitchen team" },
    { title: "Warm and private", desc: "A room designed for privacy and ease" },
  ],
  image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=60&w=1000&auto=format&fit=crop",
  ctaText: "Read our story",
};

export const chefData = {
  eyebrow: "The kitchen",
  sectionTitle: "Every plate has a story",
  name: "Chef Kareem El-Shafei",
  title: "Executive chef",
  experience: "15 years in professional kitchens",
  philosophy:
    "Cooking is a language that crosses borders. We pair modern French technique with the depth of Eastern flavour, using only seasonal produce, to make a plate people remember.",
  quote:
    "For us cooking is not preparing food. It is making a memory out of flavour, and getting the small things right.",
  image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=60&w=800&auto=format&fit=crop",
  signature: "Kareem El-Shafei",
};

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "Should we book a table in advance?",
    answer:
      "Yes. Book ahead so your table is waiting, especially at weekends and on holidays. You can book from the reservations page, or by WhatsApp or phone.",
  },
  {
    id: "faq-2",
    question: "What are your opening hours?",
    answer: `We welcome guests Saturday to Thursday (${restaurantConfig.openingHours.satToThu}) and on Friday (${restaurantConfig.openingHours.friday}).`,
  },
  {
    id: "faq-3",
    question: "Is there valet parking?",
    answer:
      "Yes, valet parking is free for every guest at the main entrance.",
  },
  {
    id: "faq-4",
    question: "Is the restaurant suitable for families and children?",
    answer:
      "It is. Maison is built for family occasions, with private rooms and a menu that suits most tastes.",
  },
  {
    id: "faq-5",
    question: "Do you deliver?",
    answer:
      "We keep the full experience in the room, so there is no delivery. Takeaway is available if you would rather eat our food at home.",
  },
  {
    id: "faq-6",
    question: "Is there a dress code?",
    answer:
      "Smart casual or elegant, in keeping with the room.",
  },
];

export const restaurantAboutData = {
  history:
    "Maison was founded as a fine-dining room for people who care about cooking. It pairs the depth of Eastern cooking with modern French technique.",
  chefQuote: chefData.quote,
  chefName: chefData.name,
  chefTitle: chefData.title,
  stats: trustStats,
  features: [
    {
      title: "Fresh produce daily",
      description: "Local and imported produce chosen for quality.",
    },
    {
      title: "A quiet, private room",
      description: "An interior built for family tables and business tables alike.",
    },
    {
      title: "Service that knows when to step back",
      description: "A team that is there when you need it and not when you do not.",
    },
  ],
};

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr Ahmed Samy",
    rating: 5,
    comment:
      "One of the best evenings I have had. The wagyu with black truffle was very tender, and the service was warm and exact.",
  },
  {
    id: "test-2",
    name: "Sara El-Mohandes",
    rating: 5,
    comment:
      "The room and the lighting made our anniversary. The music and the attention to detail were more than I expected.",
  },
  {
    id: "test-3",
    name: "Tarek El-Abd",
    rating: 4.8,
    comment:
      "The location is excellent, and the royal mezze with the lamb chops was superb. Worth coming back for.",
  },
  {
    id: "test-4",
    name: "Dr Nadia El-Fayez",
    rating: 5,
    comment:
      "The mezze and the hot chocolate soufflé were a fine end to a family dinner. Private and comfortable throughout.",
  },
  {
    id: "test-5",
    name: "Omar El-Farouk",
    rating: 4.7,
    comment:
      "A warm welcome and a team that knows the menu. The parmesan tortellini and the salmon were both exact.",
  },
  {
    id: "test-6",
    name: "Mona El-Idrissi",
    rating: 5,
    comment:
      "You can see the chef's care in the flavours. A good room for business dinners and for family.",
  },
];
