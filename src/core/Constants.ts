import type {
  IBanner,
  IBaseCard,
  ICard,
  IFcard,
  IFooter,
  IHero,
  Inavbar,
  ISectionHeader,
  IStats,
  ITeamCard,
  IValuedCard,
} from "./Types";

export const SECTION_HEADER_DATA: { [key: string]: ISectionHeader } = {
  FeaturedProperties: {
    id: 1,
    title: "Featured Properties",
    description:
      "Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein.",
    badge: "View All Testimonials",
    SectionClassName: "FeaturedPropertiesHeader",
  },
  TestimonialsHeader: {
    id: 2,
    title: "What Our Clients Say",
    badge: "View All Testimonials",
    description:
      "Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs.",
  },
  FAQ: {
    id: 3,
    title: "Frequently Asked Questions",
    badge: "View All FAQ’s",
    description:
      "Find answers to common questions about Estatein's services, property listings, and the real estate process. We're here to provide clarity and assist you every step of the way.",
  },
  OurValues: {
    id: 4,
    title: "Our Values",
    description:
      "Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.",
  },
  OurAchievements: {
    id: 5,
    title: "Our Achievements",
    description:
      "Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.",
  },
  Experience: {
    id: 6,
    title: "Navigating the Estatein Experience",
    description:
      "At Estatein, we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works.",
  },
  Team: {
    id: 7,
    title: "Meet the Estatein Team",
    description:
      "At Estatein, our success is driven by the dedication and expertise of our team. Get to know the people behind our mission to make your real estate dreams a reality.",
  },
  ValuedClients: {
    id: 8,
    title: "Our Valued Clients",
    description:
      "At Estatein, we have had the privilege of working with a diverse range of clients across various industries. Here are some of the clients we've had the pleasure of serving",
  },
};

export const NAVBAR_DATA: Inavbar[] = [
  {
    id: 1,
    label: "Home",
    path: "/",
  },
  {
    id: 2,
    label: "About Us",
    path: "/about",
  },
  {
    id: 3,
    label: "Properties",
    path: "/properties",
  },
  {
    id: 4,
    label: "Services",
    path: "/services",
  },
];

export const BANNER_DATA: IBanner = {
  id: 1,
  label: "✨Discover Your Dream Property with Estatein",
  link: "Learn More",
  path: "/Properties",
};

export const HERO_DATA: IHero = {
  title: "Discover Your Dream Property with Estatein",
  description:
    "Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.",
};

export const STATS_DATA: IStats[] = [
  {
    id: 1,
    value: "200+",
    desc: "Happy Customers",
  },
  {
    id: 2,
    value: "10k+",
    desc: "Properties For Clients",
  },
  {
    id: 3,
    value: "16+",
    desc: "Years of Experience",
  },
];

export const SERVICES_DATA: ICard[] = [
  {
    id: 1,
    icon: find,
    title: "Find Your Dream Home",
    path: "/Find",
  },
  {
    id: 2,
    icon: Unlock,
    title: "Unlock Property Value",
    path: "/Unlock",
  },
  {
    id: 3,
    icon: management,
    title: "Effortless Property Management",
    path: "/Effortless",
  },
  {
    id: 4,
    icon: invest,
    title: "Smart Investments, Informed Decisions",
    path: "/Smart",
  },
];

import management from "../assets/icons/management.svg";
import Unlock from "../assets/icons/Unlock.svg";
import find from "../assets/icons/Find.svg";
import invest from "../assets/icons/invest.svg";

/*
 *******************************
 */
import villa1 from "../assets/imgs/Seaside.png";
import villa2 from "../assets/imgs/Haven.png";
import villa3 from "../assets/imgs/Cottage.png";
// data/properties.ts
export const propertiesData = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
    image: villa1,
    price: "$550,000",
    bedrooms: 4,
    bathrooms: 3,
    type: "Villa",
  },
  {
    id: 2,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
    image: villa2,
    price: "$550,000",
    bedrooms: 4,
    bathrooms: 3,
    type: "Villa",
  },
  {
    id: 3,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
    image: villa3,
    price: "$550,000",
    bedrooms: 4,
    bathrooms: 3,
    type: "Villa",
  },
  {
    id: 4,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
    image: villa1,
    price: "$550,000",
    bedrooms: 4,
    bathrooms: 3,
    type: "Villa",
  },
];

import Wade from "../assets/imgs/Wade.png";
import john from "../assets/imgs/john.png";
import emelie from "../assets/imgs/emelie.png";

export const testimonialsData: IBaseCard[] = [
  {
    id: 1,
    rating: 5,
    title: "Exceptional Service!",
    description:
      "Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
    customerName: "Wade Warren",
    customerLocation: "USA, California",
    customerImage: Wade,
  },
  {
    id: 2,
    rating: 5,
    title: "Efficient and Reliable",
    description:
      "Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results.",
    customerName: "Emelie Thomson",
    customerLocation: "USA, Florida",
    customerImage: emelie,
  },
  {
    id: 3,
    rating: 3,
    title: "Trusted Advisors",
    description:
      "The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
    customerName: "John Mans",
    customerLocation: "USA, Nevada",
    customerImage: john,
  },
  {
    id: 1,
    rating: 2,
    title: "Exceptional Service!",
    description:
      "Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
    customerName: "Wade Warren",
    customerLocation: "USA, California",
    customerImage: Wade,
  },
];

export const FAQ_DATA: IBaseCard[] = [
  {
    id: 1,
    title: "How do I search for properties on Estatein?",
    description:
      "Learn how to use our user-friendly search tools to find properties that match your criteria.",
  },
  {
    id: 2,
    title: "What documents do I need to sell my property through Estatein?",
    description:
      "Find out about the necessary documentation for listing your property with us.",
  },
  {
    id: 3,
    title: "How can I contact an Estatein agent?",
    description:
      "Discover the different ways you can get in touch with our experienced agents.",
  },
  {
    id: 4,
    title: "How can I contact an Estatein agent?",
    description:
      "Discover the different ways you can get in touch with our experienced agents.",
  },
  {
    id: 5,
    title: "How can I contact an Estatein agent?",
    description:
      "Discover the different ways you can get in touch with our experienced agents.",
  },
];

export const CTA_DATA: ICard = {
  title: "Start Your Real Estate Journey Today",
  description:
    "Your dream property is just a click away. Whether you're looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.",
  path: "/properties",
};

export const FOOTER_DATA: IFooter[] = [
  {
    id: 1,
    title: "Home",
    links: [
      { id: 1, label: "Hero Section", path: "hero" },
      { id: 2, label: "Features", path: "features" },
      { id: 3, label: "Properties", path: "properties" },
      { id: 4, label: "Testimonials", path: "testimonials" },
      { id: 5, label: "FAQ's", path: "faq" },
    ],
  },
  {
    id: 2,
    title: "About Us",
    links: [
      { id: 1, label: "Our Story", path: "story" },
      { id: 2, label: "Our Works", path: "ourwork" },
      { id: 3, label: "How It Works", path: "howitworks" },
      { id: 4, label: "Our Team", path: "ourteam" },
      { id: 5, label: "Our Clients", path: "clients" },
    ],
  },
  {
    id: 3,
    title: "Properties",
    links: [
      { id: 1, label: "Portfolio", path: "portfolio" },
      { id: 2, label: "Categories", path: "categories" },
    ],
  },
  {
    id: 4,
    title: "Services",
    links: [
      { id: 1, label: "Valuation Mastery", path: "ValuationMastery" },
      { id: 2, label: "Strategic Marketing", path: "Marketing" },
      { id: 2, label: "Negotiation Wizardry", path: "Negotiation" },
      { id: 2, label: "Closing Success", path: "Success" },
      { id: 2, label: "Property Management", path: "Management" },
    ],
  },
  {
    id: 5,
    title: "Contact Us",
    links: [
      { id: 1, label: "Contact Form", path: "Contact" },
      { id: 2, label: "Our Offices", path: "Offices" },
    ],
  },
];

/* ******************About********************* */

export const ABOUT_HERO_DATA: IHero = {
  title: "Our Journey",
  description:
    "Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary. Over the years, we've expanded our reach, forged valuable partnerships, and gained the trust of countless clients.",
};

export const ABOUT_STATS_DATA: IStats[] = [
  {
    id: 1,
    value: "200+",
    desc: "Happy Customers",
  },
  {
    id: 2,
    value: "10k+",
    desc: "Properties For Clients",
  },
  {
    id: 3,
    value: "16+",
    desc: "Years of Experience",
  },
];

import valueStar from "../assets/icons/valueStar.png";
import valueCap from "../assets/icons/valueCap.png";
import valueClient from "../assets/icons/valueClient.png";

export const OUR_VALUE_DATA: IFcard[] = [
  {
    id: 1,
    title: "Trust",
    description:
      "Trust is the cornerstone of every successful real estate transaction.",
    icon: valueStar,
  },
  {
    id: 2,
    title: "Excellence",
    description:
      "We set the bar high for ourselves. From the properties we list to the services we provide.",
    icon: valueCap,
  },
  {
    id: 3,
    title: "Client-Centric",
    description:
      "Your dreams and needs are at the center of our universe. We listen, understand.",
    icon: valueClient,
  },
  {
    id: 1,
    title: "Our Commitment",
    description:
      "We are dedicated to providing you with the highest level of service, professionalism, and support.",
    icon: valueStar,
  },
];

export const OUR_ACHIEVEMENTS_DATA: IBaseCard[] = [
  {
    id: 1,
    title: "3+ Years of Excellence",
    description:
      "With over 3 years in the industry, we've amassed a wealth of knowledge and experience, becoming a go-to resource for all things real estate.",
  },
  {
    id: 2,
    title: "Happy Clients",
    description:
      "Our greatest achievement is the satisfaction of our clients. Their success stories fuel our passion for what we do.",
  },
  {
    id: 3,
    title: "Industry Recognition",
    description:
      "We've earned the respect of our peers and industry leaders, with accolades and awards that reflect our commitment to excellence.",
  },
];

export const EXPERIENCE_DATA: IBaseCard[] = [
  {
    id: 1,
    title: "Discover a World of Possibilities",
    description:
      "Your journey begins with exploring our carefully curated property listings. Use our intuitive search tools to filter properties based on your preferences, including location, type, size, and budget.",
  },
  {
    id: 2,
    title: "Narrowing Down Your Choices",
    description:
      "Once you've found properties that catch your eye, save them to your account or make a shortlist. This allows you to compare and revisit your favorites as you make your decision.",
  },
  {
    id: 3,
    title: "Personalized Guidance",
    description:
      "Have questions about a property or need more information? Our dedicated team of real estate experts is just a call or message away.",
  },
  {
    id: 4,
    title: "See It for Yourself",
    description:
      "Arrange viewings of the properties you're interested in. We'll coordinate with the property owners and accompany you to ensure you get a firsthand look at your potential new home.",
  },
  {
    id: 5,
    title: "Making Informed Decisions",
    description:
      "Before making an offer, our team will assist you with due diligence, including property inspections, legal checks, and market analysis. We want you to be fully informed and confident in your choice.",
  },
  {
    id: 6,
    title: "Getting the Best Deal",
    description:
      "We'll help you negotiate the best terms and prepare your offer. Our goal is to secure the property at the right price and on favorable terms.",
  },
];

import Max from "../assets/imgs/max.png";
import Sarah from "../assets/imgs/Sarah.png";
import David from "../assets/imgs/David.png";
import Michael from "../assets/imgs/Michael.png";

export const TEAM_DATA: ITeamCard[] = [
  {
    id: 1,
    title: "Max Mitchell",
    role: "Founder",
    image: Max,
  },
  {
    id: 2,
    title: "Sarah Johnson",
    role: "Chief Real Estate Officer",
    image: Sarah,
  },
  {
    id: 3,
    title: "David Brown",
    role: "Head of Property Management",
    image: David,
  },
  {
    id: 4,
    title: "Michael Turner",
    role: "Legal Counsel",
    image: Michael,
  },
];

export const VALUED_CLIENTS_DATA: IValuedCard[] = [
  {
    id: 1,
    duration: "2019",
    title: "ABC Corporation",
    domain: "Commercial Real Estate",
    category: "Luxury Home Development",
    opinion:
      "Estatein's expertise in finding the perfect office space for our expanding operations was invaluable. They truly understand our business needs.",
  },
  {
    id: 2,
    duration: "2018",
    title: "GreenTech Enterprises",
    domain: "Commercial Real Estate",
    category: "Retail Space",
    opinion:
      "Estatein's ability to identify prime retail locations helped us expand our brand presence. They are a trusted partner in our growth.",
  },
  {
    id: 3,
    duration: "2018",
    title: "GreenTech Enterprises",
    domain: "Commercial Real Estate",
    category: "Retail Space",
    opinion:
      "Estatein's ability to identify prime retail locations helped us expand our brand presence. They are a trusted partner in our growth.",
  },
];
