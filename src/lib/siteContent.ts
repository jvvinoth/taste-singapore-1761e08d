export const siteContent = {
  meta: {
    title: "Taste Singapore",
    description: "Heritage recipes meet modern warmth. From Hainanese chicken rice to chilli crab — this is Singaporean food, beautifully done.",
  },
  
  brand: {
    name: "Taste Singapore",
    tagline: "Taste Singapore, for real.",
  },

  hero: {
    headline: {
      line1: "Taste Singapore,",
      line2: "for real.",
    },
    subtext: "Heritage recipes meet modern warmth. From Hainanese chicken rice to chilli crab — this is Singaporean food, beautifully done.",
    primaryCTA: "Book a table →",
    secondaryCTA: "View menu",
    imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Hainanese chicken rice served on banana leaf",
  },

  menu: {
    sectionTitle: "Signature dishes",
    dishes: [
      {
        id: "hainanese-chicken-rice",
        name: "Hainanese Chicken Rice",
        description: "Poached chicken, fragrant rice cooked in chicken stock, ginger-chilli sauce. The dish that defines us.",
        price: "$16",
        imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Hainanese chicken rice with ginger and chilli sauce",
        size: "large",
        colSpan: "md:col-span-3",
        rowSpan: "md:row-span-2",
      },
      {
        id: "chilli-crab",
        name: "Chilli Crab",
        description: "Mud crab in sweet-spicy tomato-chilli sauce. Messy, unforgettable, worth every napkin.",
        price: "$48",
        imageUrl: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Chilli crab in rich tomato sauce",
        size: "large",
        colSpan: "md:col-span-3",
        rowSpan: "md:row-span-2",
      },
      {
        id: "laksa",
        name: "Laksa",
        description: "Spicy coconut curry noodle soup with prawns, fish cake, and tau pok. A bowl of pure comfort.",
        price: "$14",
        imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80",
        imageAlt: "Laksa noodle soup with prawns",
        size: "medium",
        colSpan: "md:col-span-2",
        rowSpan: "",
      },
      {
        id: "char-kway-teow",
        name: "Char Kway Teow",
        description: "Wok-fried flat noodles with prawns, Chinese sausage, egg, and bean sprouts. Dark, smoky, addictive.",
        price: "$12",
        imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
        imageAlt: "Char kway teow stir-fried noodles",
        size: "medium",
        colSpan: "md:col-span-2",
        rowSpan: "",
      },
      {
        id: "satay",
        name: "Satay Platter",
        description: "Grilled skewers of chicken and beef with peanut sauce, cucumber, and ketupat. Perfectly charred.",
        price: "$18",
        imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
        imageAlt: "Satay skewers with peanut sauce",
        size: "medium",
        colSpan: "md:col-span-2",
        rowSpan: "",
      },
      {
        id: "kaya-toast",
        name: "Kaya Toast Set",
        description: "Crispy toast with coconut-egg jam, soft-boiled eggs, and kopi. The breakfast that built a nation.",
        price: "$8",
        imageUrl: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Kaya toast with soft-boiled eggs and coffee",
        size: "horizontal",
        colSpan: "md:col-span-6",
        rowSpan: "",
      },
    ],
  },

  booking: {
    eyebrow: "Reserve your table",
    title: "Join us for a meal",
    description: "Book ahead for dinner, or drop by for lunch. We take reservations via phone or WhatsApp.",
    phoneNumber: "+65 6123 4567",
    phoneDisplay: "+65 6123 4567",
    whatsappNumber: "+6561234567",
    whatsappDisplay: "WhatsApp us",
    hours: "Lunch: 11:30am–3pm • Dinner: 5:30pm–10pm",
    formTitle: "Or fill in your details",
    formCTA: "Request booking →",
  },

  story: {
    eyebrow: "Our story",
    title: "Heritage, done right",
    paragraphs: [
      "Taste Singapore started in a kopitiam, where our founder learned to cook from his grandmother — a third-generation hawker who believed food was memory, comfort, and identity all at once.",
      "We're not fusion. We're not reinventing. We're honoring recipes that have fed families for decades, with the respect and precision they deserve.",
      "Every dish is made from scratch. Every spice blend is balanced by hand. And every plate that leaves our kitchen carries the soul of Singapore's food heritage.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Chef preparing traditional Singaporean dishes",
    chefNote: {
      quote: "Good food is honest. It doesn't need to shout. It just needs to taste like home.",
      attribution: "— Wei Chen, Head Chef",
    },
  },

  location: {
    eyebrow: "Visit us",
    title: "Find us in the heart of the city",
    address: {
      line1: "123 Orchard Road",
      line2: "#01-45 The Food Hall",
      line3: "Singapore 238858",
    },
    hours: {
      weekdays: "Mon–Fri: 11:30am–3pm, 5:30pm–10pm",
      weekends: "Sat–Sun: 11:30am–10pm",
      closed: "Closed on public holidays",
    },
    phone: "+65 6123 4567",
    email: "hello@tastesingapore.sg",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8193500834384!2d103.83187631475393!3d1.2789938621266446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da19a2aaa1c9e3%3A0xac4e9b393a7a3c0b!2sOrchard%20Road%2C%20Singapore!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s",
  },

  footer: {
    tagline: "Heritage recipes, modern warmth.",
    sections: [
      {
        title: "Visit",
        links: [
          { label: "123 Orchard Road #01-45", href: "#location" },
          { label: "Singapore 238858", href: "#location" },
          { label: "+65 6123 4567", href: "tel:+6561234567" },
        ],
      },
      {
        title: "Hours",
        links: [
          { label: "Mon–Fri: 11:30am–3pm, 5:30pm–10pm", href: "#location" },
          { label: "Sat–Sun: 11:30am–10pm", href: "#location" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Instagram", href: "https://instagram.com" },
          { label: "Facebook", href: "https://facebook.com" },
          { label: "Email us", href: "mailto:hello@tastesingapore.sg" },
        ],
      },
    ],
    legal: "© 2024 Taste Singapore. All rights reserved.",
  },

  nav: {
    links: [
      { label: "Menu", href: "#menu" },
      { label: "Book a Table", href: "#booking" },
      { label: "About", href: "#story" },
      { label: "Location", href: "#location" },
    ],
    cta: "Book Now →",
  },
} as const;

export type SiteContent = typeof siteContent;
