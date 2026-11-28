export interface MediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: string;
  category:
    | "Culinary Spread"
    | "Luxury Buffets"
    | "Live Counters"
    | "Event Packaging"
    | "Event Reels";
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface GlimpseItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

// Generate all 57 client photos from /public/images/pic1 (1).jpeg .. pic1 (57).jpeg
const photoCategories: Record<
  number,
  { title: string; category: MediaItem["category"] }
> = {
  1: { title: "Saffron Basanti Pulao in Clay Handi", category: "Culinary Spread" },
  2: { title: "Signature Aayesh Caterer Gift & Takeaway Bags", category: "Event Packaging" },
  3: { title: "Golden Crispy Bhetki Fish Fry", category: "Culinary Spread" },
  4: { title: "Traditional Bengali Clay-Pot Feast Spread", category: "Culinary Spread" },
  5: { title: "Artisanal Starter Platter", category: "Culinary Spread" },
  6: { title: "Slow-Cooked Kosha Mangsho in Earthen Pot", category: "Culinary Spread" },
  7: { title: "Signature Bengali Main Course", category: "Culinary Spread" },
  8: { title: "Festive Delicacy Presentation", category: "Culinary Spread" },
  9: { title: "Authentic Homestyle Curry", category: "Culinary Spread" },
  10: { title: "Creamy Doi Phulkopi in Clay Handi", category: "Culinary Spread" },
  11: { title: "Royal Feast Preparation", category: "Culinary Spread" },
  12: { title: "Chef-Crafted Appetizers", category: "Culinary Spread" },
  13: { title: "Festive Vegetarian Delicacy", category: "Culinary Spread" },
  14: { title: "Traditional Sweet & Chutney Course", category: "Culinary Spread" },
  15: { title: "Uniformed Hospitality & Buffet Service Team", category: "Luxury Buffets" },
  16: { title: "Live Buffet & Chafing Dish Service", category: "Luxury Buffets" },
  17: { title: "Curated Banquet Table Styling", category: "Luxury Buffets" },
  18: { title: "Illuminated Welcome & Salad Counter", category: "Live Counters" },
  19: { title: "Aayesh Caterer Event Backdrop & Decor", category: "Luxury Buffets" },
  20: { title: "Attentive Counter Staff & Chaat Display", category: "Live Counters" },
  21: { title: "Grand Reception Dining Arrangement", category: "Luxury Buffets" },
  22: { title: "Freshly Prepared Salad & Accompaniments", category: "Live Counters" },
  23: { title: "Decorative Buffet Illumination", category: "Luxury Buffets" },
  24: { title: "Celebration Dining Counter", category: "Luxury Buffets" },
  25: { title: "Artisanal Fruit Carving & Dessert Cups", category: "Live Counters" },
  26: { title: "Live Dessert & Fruit Artistry", category: "Live Counters" },
  27: { title: "Ornate Buffet & Lamp Styling", category: "Luxury Buffets" },
  28: { title: "Fine Event Crockery & Serving Display", category: "Luxury Buffets" },
  29: { title: "Handcrafted Fruit Sculptures", category: "Live Counters" },
  30: { title: "Fresh Skewered Fruit & Salad Station", category: "Live Counters" },
  31: { title: "Evening Banquet Counter Setup", category: "Luxury Buffets" },
  32: { title: "Festive Reception Food Court", category: "Luxury Buffets" },
  33: { title: "Warm Ambient Buffet Counter", category: "Luxury Buffets" },
  34: { title: "Chef-Led Live Counter", category: "Live Counters" },
  35: { title: "Crispy Noodle & Vegetable Salad Display", category: "Live Counters" },
  36: { title: "Gourmet Starter & Salad Presentation", category: "Live Counters" },
  37: { title: "Signature Reception Counter", category: "Luxury Buffets" },
  38: { title: "Elegant Floral & Lamp Buffet Decor", category: "Luxury Buffets" },
  39: { title: "Curated Evening Feast Lineup", category: "Luxury Buffets" },
  40: { title: "Luxury Backlit Arch Buffet & Chef Station", category: "Luxury Buffets" },
  41: { title: "Royal Banquet Chafing Lineup", category: "Luxury Buffets" },
  42: { title: "Bespoke Event Hospitality Setup", category: "Luxury Buffets" },
  43: { title: "Illuminated Mandala Buffet Counter", category: "Luxury Buffets" },
  44: { title: "Grand Wedding Buffet Arrangement", category: "Luxury Buffets" },
  45: { title: "Gold Mandala Backlit Buffet & Buddha Decor", category: "Luxury Buffets" },
  46: { title: "Premium Banquet Hall Catering Setup", category: "Luxury Buffets" },
  47: { title: "Festive Reception Dining Showcase", category: "Luxury Buffets" },
  48: { title: "Classic Chafing & Floral Arrangement", category: "Luxury Buffets" },
  49: { title: "Evening Celebration Counter", category: "Luxury Buffets" },
  50: { title: "Grand Golden Banquet Buffet Hall", category: "Luxury Buffets" },
  51: { title: "Hygienic Portion-Packed Event Meals", category: "Event Packaging" },
  52: { title: "Bulk Event Meal Preparation", category: "Event Packaging" },
  53: { title: "Organized Catering Dispatch", category: "Event Packaging" },
  54: { title: "Sealed Freshness Meal Containers", category: "Event Packaging" },
  55: { title: "Large-Scale Hygienic Food Packing", category: "Event Packaging" },
  56: { title: "Ready-to-Serve Event Parcel Kits", category: "Event Packaging" },
  57: { title: "Branded Aayesh Caterer Takeaway Parcels", category: "Event Packaging" },
};

export const galleryImages: MediaItem[] = Array.from({ length: 57 }, (_, idx) => {
  const num = idx + 1;
  const meta = photoCategories[num] ?? {
    title: `Aayesh Caterer Showcase #${num}`,
    category: "Luxury Buffets" as const,
  };
  return {
    id: `img-${num}`,
    type: "image",
    src: `/images/pic1 (${num}).jpeg`,
    title: meta.title,
    category: meta.category,
  };
});

const videoPosters = [
  "/images/pic1 (50).jpeg",
  "/images/pic1 (45).jpeg",
  "/images/pic1 (4).jpeg",
  "/images/pic1 (40).jpeg",
  "/images/pic1 (25).jpeg",
  "/images/pic1 (19).jpeg",
  "/images/pic1 (1).jpeg",
  "/images/pic1 (15).jpeg",
];

const videoTitles = [
  "Grand Wedding Banquet Setup & Live Service",
  "Luxury Backlit Buffet Counter Walkthrough",
  "Traditional Bengali Clay-Pot Feast Showcase",
  "Live Food Station & Fruit Carving Highlights",
  "Evening Reception Dining & Hospitality",
  "Decorated Welcome & Starter Counter",
  "Chef Team & Hygienic Food Preparation",
  "Full Event Catering Experience in Kolkata",
];

export const galleryVideos: MediaItem[] = Array.from({ length: 8 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `vid-${num}`,
    type: "video",
    src: `/videos/videos1 (${num}).mp4`,
    poster: videoPosters[idx],
    title: videoTitles[idx],
    category: "Event Reels",
  };
});

export const siteData = {
  company: {
    name: "Aayesh Caterer",
    fullTitle: "Aayesh Caterer & Food Supplier",
    tagline: "TASTE WITH REST",
    since: "Since 2007",
    owner: "Palash Sarkar",
    description:
      "Serving Kolkata since 2007 from 105/3/H/18, Bidhan Nagar Road, Ultadanga, Aayesh Caterer crafts unforgettable culinary experiences — from royal wedding banquets and authentic clay-pot Bengali feasts to illuminated live food stations and hygienic bulk meal parcels.",
  },

  navigation: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ],

  contact: {
    phoneDisplay: "+91 92316 17604",
    phoneRaw: "9231617604",
    phoneHref: "tel:+919231617604",
    whatsappHref:
      "https://wa.me/919231617604?text=Hello%20Aayesh%20Caterer%2C%20I%20would%20like%20to%20inquire%20about%20catering%20services.",
    email: "aayeshcaterer@gmail.com",
    emailHref: "mailto:aayeshcaterer@gmail.com",
  },

  location: {
    landmark: "Landmark - 15 No Bus Stand",
    area: "Ultadanga, Kolkata",
    fullAddress:
      "105/3/H/18, Bidhan Nagar Road, Ultadanga (Landmark - 15 No Bus Stand), Kolkata, West Bengal, 700067",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700067",
    mapUrl: "https://maps.google.com/maps?q=22.5920042%2C88.3882085&z=17&hl=en",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=22.5920042,88.3882085&z=17&output=embed",
  },

  social: {
    facebookName: "Aayesh caterer",
    facebookUrl: "https://www.facebook.com/share/1GBLN3gLq2/",
  },

  hero: {
    eyebrow: "Since 2007 • Ultadanga, Kolkata • Led by Palash Sarkar",
    title: "Aayesh Caterer",
    tagline: "Taste With Rest",
    description:
      "Where authentic Bengali culinary heritage meets grand modern hospitality. Relax and enjoy your celebration while we orchestrate every course, counter, and detail.",
    primaryCTA: "Explore Our Feast",
    secondaryCTA: "Call +91 92316 17604",
    heroImage: "/images/pic1 (50).jpeg",
    accentImage: "/images/pic1 (4).jpeg",
  },

  glimpses: [
    {
      id: "glimpse-about",
      label: "01 • Our Story",
      title: "About Palash Sarkar & Aayesh",
      subtitle: "Hospitality built on Taste With Rest",
      href: "#about",
      image: "/images/pic1 (15).jpeg",
    },
    {
      id: "glimpse-services",
      label: "02 • Offerings",
      title: "Bespoke Catering Services",
      subtitle: "Weddings, Live Counters & Bulk Supply",
      href: "#services",
      image: "/images/pic1 (45).jpeg",
    },
    {
      id: "glimpse-culinary",
      label: "03 • Signature Menu",
      title: "Clay-Pot & Royal Delicacies",
      subtitle: "Basanti Pulao, Kosha Mangsho & Paturi",
      href: "#culinary",
      image: "/images/pic1 (1).jpeg",
    },
    {
      id: "glimpse-gallery",
      label: "04 • Portfolio",
      title: "57 Event & Dish Photographs",
      subtitle: "Click any photo for full-screen view",
      href: "#gallery",
      image: "/images/pic1 (40).jpeg",
    },
    {
      id: "glimpse-videos",
      label: "05 • Cinema Reels",
      title: "8 Live Event Videos",
      subtitle: "Walkthroughs & real celebration setups",
      href: "#videos",
      image: "/images/pic1 (25).jpeg",
    },
    {
      id: "glimpse-contact",
      label: "06 • Book Now",
      title: "Ultadanga Location & Inquiry",
      subtitle: "15 No Bus Stand, Kolkata 700067",
      href: "#contact",
      image: "/images/pic1 (2).jpeg",
    },
  ] as GlimpseItem[],

  about: {
    eyebrow: "The Philosophy Behind Taste With Rest",
    title: "Hospitality That Lets You Celebrate Without Worry",
    paragraphs: [
      "At Aayesh Caterer, led by Palash Sarkar since 2007 in Ultadanga, Kolkata, we specialize in crafting unforgettable culinary experiences for every occasion. Starting as a small initiative for friends and family events, our journey grew through word of mouth—captivating guests with unique flavors, beautiful presentations, and heartfelt service.",
      "We believe food is more than just sustenance—it is an experience, a story, and a memory. Blending tradition with innovation, we bring authenticity, modern flair, and a stress-free catering experience to every table.",
    ],
    pillars: [
      {
        title: "Customizable Menus",
        detail:
          "Tailored to suit your preferences and event themes, ensuring every dish complements the occasion—including vegetarian, vegan, and gluten-free options.",
      },
      {
        title: "Multi-Cuisine Excellence",
        detail:
          "From traditional Indian and authentic Bengali clay-pot flavors to contemporary global cuisines, our skilled chefs craft culinary masterpieces.",
      },
      {
        title: "Professional Service",
        detail:
          "Direct supervision by Palash Sarkar with timely delivery, illuminated buffet presentation, and uniformed staff for a stress-free celebration.",
      },
    ],
    images: [
      "/images/pic1 (14).jpeg",
      "/images/pic1 (15).jpeg",
      "/images/pic1 (45).jpeg",
    ],
  },

  socialEvents: [
    {
      num: "01",
      title: "Wedding Catering",
      description:
        "From luxurious multi-course meals to curated buffet spreads tailored to your style, traditions, and preferences.",
      points: [
        "Customized menus, from traditional Indian to global cuisines",
        "Elegant presentation and live food stations",
        "Managing large guest lists with flawless service",
      ],
    },
    {
      num: "02",
      title: "Birthday Parties",
      description:
        "Delectable dishes and creative setups—from kids' theme parties to sophisticated milestone celebrations.",
      points: [
        "Finger foods, themed cakes, and desserts",
        "Customizable snacks and meal options for all age groups",
        "Festive table settings and interactive food counters",
      ],
    },
    {
      num: "03",
      title: "Anniversaries & Private Events",
      description:
        "Celebrate love, family, and togetherness with a curated dining experience and a warm, personalized atmosphere.",
      points: [
        "Bespoke intimate dining menus crafted to perfection",
        "Personalized table & buffet presentation",
      ],
    },
    {
      num: "04",
      title: "Festivals & Community Events",
      description:
        "Bringing the flavors of celebration to life with festive-themed menus that honor traditions while adding a contemporary twist.",
      points: [
        "Traditional bhog, pujas, and community feast spreads",
        "Hygienic bulk preparation and timely service",
      ],
    },
  ],

  corporateEvents: [
    {
      num: "01",
      title: "Business Meetings",
      description:
        "Fuel productivity and creativity with thoughtfully curated menus—from light refreshments to complete meal packages.",
    },
    {
      num: "02",
      title: "Corporate Conferences",
      description:
        "Elegant buffets or plated meals, punctual on-time service for large guest lists, and energizing refreshment breaks with beverages, snacks, and desserts.",
    },
    {
      num: "03",
      title: "Office Parties & Celebrations",
      description:
        "Celebrate company milestones, product launches, and festive occasions—from casual finger foods to extravagant feasts.",
    },
    {
      num: "04",
      title: "Training Sessions & Seminars",
      description:
        "Keep attendees refreshed during long sessions with convenient boxed meals, healthy snacks & beverages, and multi-course lunch and dinner spreads.",
    },
  ],

  corporatePillars: [
    {
      title: "Professionalism",
      detail:
        "Timely service and impeccable presentation that uphold your corporate image.",
    },
    {
      title: "Dietary Flexibility",
      detail:
        "Customizable menus catering to vegetarian, vegan, and gluten-free preferences.",
    },
    {
      title: "Stress-Free Execution",
      detail:
        "We handle every culinary and service detail so you can focus on business priorities.",
    },
  ],

  menuCategories: [
    {
      id: "fish-starters",
      title: "Fish & Seafood Starters",
      badge: "Kolkata Classics",
      note: "",
      items: [
        { name: "Fish Fry", price: "₹80/-" },
        { name: "Fish Butter Fry", price: "₹80/-" },
        { name: "Fish Kabiraji", price: "₹100/-" },
        { name: "Baby Fish Fry", price: "₹30/-" },
        { name: "Lotey Fry", price: "₹40/-" },
        { name: "Golden Prawn Fry (4 Pcs)", price: "₹100/-" },
        { name: "Kolkata Bhetki Fish Fry", price: "₹120/-" },
      ],
    },
    {
      id: "chicken-starters",
      title: "Chicken Starters",
      badge: "Fresh & Crispy",
      note: "",
      items: [
        { name: "Chicken Kebab (4 Pcs)", price: "₹100/-" },
        { name: "Chicken Pakoda (3 Pcs)", price: "₹50/-" },
        { name: "Chicken Momo", price: "On Order" },
      ],
    },
    {
      id: "combos",
      title: "Signature Meal Combos",
      badge: "Popular Combos",
      note: "",
      items: [
        { name: "Fried Rice + Chilli Chicken (2 Pcs)", price: "₹100/-" },
        { name: "Basanti Pulao + Chicken Kasha (2 Pcs)", price: "₹100/-" },
      ],
    },
    {
      id: "biriyani-chaap",
      title: "Biriyani & Chaap Specials",
      badge: "Advance Order",
      note: "1 Day Advance Order Required (একদিন আগে অর্ডার করতে হবে)",
      items: [
        { name: "Mutton Biriyani", price: "₹225/-" },
        { name: "Chicken Biriyani", price: "₹130/-" },
        { name: "Chicken Chaap", price: "₹80/-" },
      ],
    },
  ],

  services: [
    {
      number: "01",
      title: "Wedding & Reception Banquets",
      subtitle: "Grand Full-Service Event Catering",
      description:
        "Complete culinary orchestration for Bengali weddings, Bou Bhaat receptions, engagements, and family milestones with luxury backlit buffet counters and uniformed hospitality staff.",
      highlights: [
        "Designer golden & illuminated buffet counters",
        "Uniformed stewards & dedicated counter supervisors",
        "Custom multi-course veg & non-veg menus",
      ],
      image: "/images/pic1 (50).jpeg",
    },
    {
      number: "02",
      title: "Authentic Bengali Clay-Pot Feasts",
      subtitle: "Heritage Recipes in Decorated Handis",
      description:
        "Rich, aromatic Bengali classics cooked to perfection and presented in traditional decorated earthen pots — ideal for traditional ceremonies, Annaprashan, and family feasts.",
      highlights: [
        "Saffron Basanti Pulao with cashews & raisins",
        "Slow-cooked Kosha Mangsho & Bhetki Paturi",
        "Doi Phulkopi, Crispy Fish Fry & Payesh",
      ],
      image: "/images/pic1 (4).jpeg",
    },
    {
      number: "03",
      title: "Live Counters & Fruit Artistry",
      subtitle: "Interactive Culinary & Dessert Stations",
      description:
        "Visually captivating live stations featuring handcrafted watermelon and pineapple sculptures, crisp salad bowls, skewered fresh fruits, and curated dessert cups.",
      highlights: [
        "Artisanal fruit carving centerpieces",
        "Individual dessert & chaat cups",
        "Crispy noodle salads & live welcome counters",
      ],
      image: "/images/pic1 (25).jpeg",
    },
    {
      number: "04",
      title: "Hygienic Packed Meals & Bulk Supply",
      subtitle: "Branded Parcels & Corporate Orders",
      description:
        "Clean, sealed portion-packed meal containers and branded Aayesh Caterer takeaway bags for corporate events, pujas, home gatherings, and large-scale food supply.",
      highlights: [
        "Leak-proof sealed portion containers",
        "Branded Aayesh Caterer carry & gift bags",
        "Timely bulk dispatch across Kolkata",
      ],
      image: "/images/pic1 (57).jpeg",
    },
    {
      number: "05",
      title: "Designer Buffet & Event Decor Styling",
      subtitle: "Illuminated Counters & Floral Ambiance",
      description:
        "Signature backlit golden mandala and arch buffet counters paired with ambient table lamps, floral centerpieces, and curated dining layouts that elevate any banquet venue.",
      highlights: [
        "Backlit gold mandala & arch counters",
        "Warm lamp & floral table arrangements",
        "Cohesive theme styling for indoor & outdoor halls",
      ],
      image: "/images/pic1 (40).jpeg",
    },
    {
      number: "06",
      title: "Uniformed Hospitality & Counter Service",
      subtitle: "Trained Stewards & Live Supervision",
      description:
        "Courteous, uniformed catering stewards and dedicated veg/non-veg counter supervisors ensuring smooth guest flow, spotless chafing stations, and effortless hosting.",
      highlights: [
        "Uniformed serving & buffet hospitality staff",
        "Dedicated veg & non-veg counter management",
        "End-to-end event floor supervision",
      ],
      image: "/images/service-hospitality-enhanced.jpg",
    },
  ] as ServiceItem[],

  culinaryHighlights: [
    {
      id: "dish-1",
      name: "Basanti Pulao",
      tag: "Heritage Rice",
      description: "Fragrant golden gobindobhog rice studded with cashews, raisins, and whole garam masala.",
      image: "/images/pic1 (1).jpeg",
    },
    {
      id: "dish-2",
      name: "Kosha Mangsho",
      tag: "Signature Meat",
      description: "Slow-braised mutton in velvety caramelized onion and whole-spice gravy.",
      image: "/images/pic1 (6).jpeg",
    },
    {
      id: "dish-3",
      name: "Bhetki Fish Fry",
      tag: "Kolkata Classic",
      description: "Golden-crusted Kolkata-style fish fry served crisp in decorated clay handis.",
      image: "/images/pic1 (3).jpeg",
    },
    {
      id: "dish-4",
      name: "Doi Phulkopi",
      tag: "Royal Vegetarian",
      description: "Tender cauliflower florets simmered in spiced yogurt, cashew, and ghee.",
      image: "/images/pic1 (10).jpeg",
    },
    {
      id: "dish-5",
      name: "Fruit Art & Dessert Cups",
      tag: "Live Station",
      description: "Hand-carved fruit displays paired with chilled individual dessert cups.",
      image: "/images/pic1 (25).jpeg",
    },
    {
      id: "dish-6",
      name: "Crispy Noodle Salad",
      tag: "Starter Display",
      description: "Crunchy golden noodles tossed with garden vegetables and vibrant peppers.",
      image: "/images/pic1 (35).jpeg",
    },
  ],
};
