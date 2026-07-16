export const site = {
  name: "Tivis Home Repair",
  shortName: "Tivis Home Repair",
  phone: "(423) 457-3298",
  phoneHref: "tel:+14234573298",
  email: "info@tivishomerepair.com", // placeholder — confirm with client
  address: "Chattanooga, TN", // mobile handyman, no walk-in storefront
  mapsHref: "https://maps.google.com/?q=Chattanooga,+TN",
  hours: "Call ahead to confirm today's hours",
  tagline: "Chattanooga's trusted handyman — repairs, remodels & fix-it lists done right.",
  serving: "General home repairs & handyman services across Chattanooga, TN",
  city: "Chattanooga",
  region: "the Chattanooga area", // broader service region, used in narrative copy
  license: "", // leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Reliable Home Repair, Done Right",
  },

  // ── Header strip ─────────────────────────────────────────────────
  headerTag: "Chattanooga's handyman for repairs, remodels & honey-do lists",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A local, reliable handyman for general repairs, drywall, painting, fixture installs and small remodels — serving Chattanooga, TN and the surrounding area, one fix-it list at a time.",
  footerVisitLine: "Mobile service — we come to you",
  footerAreaSuffix: "and surrounding Chattanooga, Tennessee communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got a fix-it list?",
  ctaHeadingAccent: "Let's get it done.",
  ctaSub:
    "Call, text, or send a message with what needs fixing — we'll confirm the details and get it scheduled.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Tivis Home Repair. What can we help you with?",
    quick: [
      { key: "quote", label: "📝 Get a quote" },
      { key: "schedule", label: "📅 Schedule a repair" },
      { key: "services", label: "🛠️ What services do you offer?" },
      { key: "area", label: "📍 Do you serve my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Get a quote",
      schedule: "Schedule a repair",
      services: "Services question",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what needs fixing or installed?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Tivis Home Repair | Handyman Services in Chattanooga, TN",
      description:
        "Tivis Home Repair is Chattanooga, TN's go-to handyman: general repairs, drywall, painting, fixture installs and small remodels. Call (423) 457-3298.",
      keywords: [
        "handyman Chattanooga TN",
        "home repair Chattanooga",
        "drywall repair Chattanooga",
        "fixture installation Chattanooga TN",
        "small remodel handyman Chattanooga",
        "painting handyman Chattanooga",
        "honey do list Chattanooga",
        "mobile handyman Tennessee",
      ],
    },
    services: {
      title: "Services | Tivis Home Repair — Handyman in Chattanooga, TN",
      description:
        "General repairs, drywall repair, interior & exterior painting, fixture installation and small remodels — Tivis Home Repair serving Chattanooga, TN. Call (423) 457-3298.",
    },
    contact: {
      title: "Contact | Tivis Home Repair — Chattanooga, TN",
      description:
        "Call or text (423) 457-3298 to schedule a repair, remodel or fixture install with Tivis Home Repair, serving Chattanooga, TN.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61572583697807", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Chattanooga,+TN", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "General Repairs",
  "Drywall Repair",
  "Interior/Exterior Painting",
  "Fixture Installation",
  "Small Remodel",
  "Other / Not Sure",
];
export const contactFormButtonLabel = "Request a Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "General Repairs", icon: "wrench" },
  { label: "Drywall & Painting", icon: "paintroller" },
  { label: "Fixture Installs", icon: "showerhead" },
  { label: "Small Remodels", icon: "gauge" },
];

// "Tired of…" pain points
export const painPoints = [
  "Calling around and never getting a callback",
  "A growing to-do list that never gets shorter",
  "Contractors too busy for \"small\" jobs",
  "A patch job that looks worse than the problem",
  "Waiting weeks for someone to show up",
  "Getting the runaround on a simple quote",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "One Call for Any Job",
    desc: "From a leaky faucet to a small remodel — one reliable handyman for the whole list, no juggling contractors.",
  },
  {
    icon: "handshake",
    title: "Upfront, Fair Pricing",
    desc: "A clear quote before any work starts. No surprise charges once the job is underway.",
  },
  {
    icon: "store",
    title: "No Job Too Small",
    desc: "A single fix, a full honey-do list, or a small remodel — every job gets the same attention to detail.",
  },
  {
    icon: "warehouse",
    title: "Local & Dependable",
    desc: "Based right here in Chattanooga — showing up on time and doing the work right, every visit.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Prompt callbacks and honest scheduling",
  "Upfront pricing before any work begins",
  "Clean, careful work on every job site",
  "General repairs, drywall, painting & installs",
  "Residential jobs, big or small, done right",
];

// Trust strip
export const trustBadges = [
  "Reliable & On Time",
  "Upfront Pricing",
  "No Job Too Small",
  "Free Estimates",
  "Local to Chattanooga",
  "Clean, Careful Work",
];

// What We Do (image cards)
export const services = [
  {
    title: "General Home Repairs",
    desc: "From squeaky doors to loose railings and everything in between — the everyday repairs that keep a home running smoothly.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Drywall Repair & Patching",
    desc: "Holes, cracks and water-damaged drywall patched and finished smooth, blended in so you'd never know it was there.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Interior & Exterior Painting",
    desc: "Clean, careful painting for a single room, a trim refresh, or a full exterior repaint — prepped right and finished neat.",
    img: "/images/home.jpg",
  },
  {
    title: "Fixture & Faucet Installation",
    desc: "Light fixtures, ceiling fans, faucets and hardware installed or swapped out cleanly and correctly the first time.",
    img: "/images/faucet.jpg",
  },
  {
    title: "Small Remodels",
    desc: "Bathroom refreshes, kitchen updates and small room renovations handled start to finish, sized right for a handyman scope.",
    img: "/images/tools.jpg",
  },
  {
    title: "The Honey-Do List",
    desc: "That growing list of little jobs around the house — shelving, trim, caulking, minor plumbing and more, all in one visit.",
    img: "/images/fittings.jpg",
  },
];

export const reasons = [
  {
    title: "One Reliable Handyman",
    desc: "Skip juggling multiple contractors — one dependable call covers repairs, painting, installs and small remodels.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before work starts. No surprise numbers once the job's already underway.",
  },
  {
    title: "No Job Too Small",
    desc: "A single loose hinge or a full remodel — every job gets the same careful, honest work.",
  },
  {
    title: "Local, Not a Franchise",
    desc: "Based in Chattanooga, showing up when we say we will and doing the work right every time.",
  },
];

export const steps = [
  {
    title: "Call, Text, or Message",
    desc: "Tell us what needs fixing — one item or a full list. A photo of the problem helps too.",
  },
  {
    title: "We Scope the Job",
    desc: "We talk through what's needed and give you a clear, honest estimate before anything starts.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One number agreed on before work begins — no surprise charges once we're on site.",
  },
  {
    title: "The Work Gets Done Right",
    desc: "Clean, careful work from start to finish, whether it's one repair or a full remodel.",
  },
  {
    title: "One Less Thing on Your List",
    desc: "The job's done, the mess is cleaned up, and you've got a handyman you can call again.",
  },
];

export const testimonials = [
  {
    name: "Melissa T. (placeholder)",
    area: "Chattanooga, TN",
    text: "Had a whole list of small repairs piling up for months. Tivis knocked it all out in one visit — drywall patch, a new light fixture, a sticky door. Fair price, no runaround.",
  },
  {
    name: "Gary P. (placeholder)",
    area: "Hixson, TN",
    text: "Needed a bathroom faucet swapped and some trim repainted. Showed up on time, worked clean, and the price matched the quote exactly.",
  },
  {
    name: "Denise W. (placeholder)",
    area: "East Ridge, TN",
    text: "Great with the small stuff other contractors won't bother with. Quick to respond and easy to schedule around my work hours.",
  },
];

export const areas = [
  "Chattanooga",
  "Hixson",
  "East Ridge",
  "Red Bank",
  "Signal Mountain",
  "Soddy-Daisy",
  "Collegedale",
  "Ooltewah",
  "Lookout Mountain",
  "East Brainerd",
  "Harrison",
  "Lakesite",
];

export const faqs = [
  {
    q: "What areas do you serve?",
    a: "We're based in Chattanooga, TN and serve the surrounding area including Hixson, East Ridge, Red Bank, Signal Mountain, Soddy-Daisy, Collegedale, Ooltewah and nearby communities.",
  },
  {
    q: "Do you handle small jobs, or just bigger projects?",
    a: "Both, and we mean it — a single loose hinge or a full fix-it list gets the same attention as a small remodel. No job is too small.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear estimate before any work begins, so there are no surprise numbers once we're on site.",
  },
  {
    q: "What services do you offer?",
    a: "General home repairs, drywall repair and patching, interior and exterior painting, fixture and faucet installation, and small remodels.",
  },
  {
    q: "Do you have a storefront I can visit?",
    a: "We're a mobile handyman service — no storefront. We come to you, wherever you are in the Chattanooga area.",
  },
  {
    q: "How do I schedule a repair?",
    a: "Call or text (423) 457-3298, or send a message through the contact form, and we'll confirm a time that works for you.",
  },
  {
    q: "Do you do interior and exterior painting?",
    a: "Yes — single rooms, trim touch-ups, and full exterior repaints, all prepped properly and finished clean.",
  },
  {
    q: "Can you help with a whole list of small repairs at once?",
    a: "That's a lot of what we do. Send over your list and we'll knock it out in as few visits as possible.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "General repairs" },
  { img: "/images/fixtures.jpg", title: "Drywall patching" },
  { img: "/images/home.jpg", title: "Interior & exterior painting" },
  { img: "/images/faucet.jpg", title: "Fixture installs" },
  { img: "/images/tools.jpg", title: "Small remodels" },
  { img: "/images/fittings.jpg", title: "Honey-do lists" },
  { img: "/images/commercial.jpg", title: "Careful, clean work" },
  { img: "/images/whb-truck.jpg", title: "On the job in Chattanooga" },
];
