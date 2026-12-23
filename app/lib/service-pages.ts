export type ServicePageData = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  includes: string[];
  benefits: { title: string; body: string }[];
  process: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  whatsappMessage: string;
};

export const servicePages: ServicePageData[] = [
  {
    slug: "website-design",
    name: "Website design & development",
    shortName: "Website design",
    title: "Website Design for Local Businesses in Pakistan | SiteSphere",
    metaDescription:
      "Custom, mobile-first websites for local businesses in Pakistan: clear services, real photos, and call, booking and WhatsApp buttons where customers actually tap.",
    h1: "Website design for local businesses in Pakistan",
    intro:
      "A local business website has one job: help a nearby customer decide quickly and get in touch. SiteSphere builds custom, mobile-first websites around how your customers decide, with clear services, real photos, and booking, call and WhatsApp buttons exactly where thumbs land.",
    includes: [
      "Custom design for your brand",
      "Mobile-first build on Next.js",
      "Booking, call and WhatsApp actions",
      "Copy written for your services",
      "Hosting, SSL and domain setup",
      "Training so your team can edit",
    ],
    benefits: [
      {
        title: "Understood in seconds",
        body: "Visitors see what you do, where you are and how to book within seconds, instead of hunting through pages for a phone number.",
      },
      {
        title: "Built for phones first",
        body: "Most local searches happen on a phone, often on a weak signal. Pages are designed mobile-first and kept fast, so they open quickly and read clearly.",
      },
      {
        title: "You own everything",
        body: "The domain, the design, the code, the content and your analytics data are yours. If you ever move on, everything is handed over.",
      },
    ],
    process: [
      {
        title: "Free audit",
        body: "We look at how you show up today: search rankings, your map listing, reviews, site speed and what nearby competitors are doing better.",
      },
      {
        title: "Plan and proposal",
        body: "We agree on the pages and the one action each page should drive, then send a written proposal with a fixed scope and cost.",
      },
      {
        title: "Design & build",
        body: "You see designs early, give feedback, and watch the site come together on a private preview link before anything goes live.",
      },
      {
        title: "Launch",
        body: "We move your domain without losing existing rankings, connect call and form tracking, and update your Google Business Profile to match.",
      },
    ],
    faqs: [
      {
        q: "How long until my new site is live?",
        a: "Most local business sites go live within four to eight weeks of kickoff. Your proposal includes a dated plan, and you can follow progress on a private preview link the whole time.",
      },
      {
        q: "Do I own the website?",
        a: "Yes. The domain, the design, the code, the content and your analytics data are yours. If you ever move on, we hand everything over.",
      },
      {
        q: "We already have a website. Do we need a new one?",
        a: "Not always. Our audit tells you whether improving your current site is enough or whether a rebuild will pay off sooner. We will recommend the cheaper option when it does the job.",
      },
      {
        q: "Can customers book or message us from the site?",
        a: "Yes. Booking, call and WhatsApp actions are built into the pages where customers expect them, and enquiries can be tracked so you know which pages bring them in.",
      },
    ],
    whatsappMessage:
      "Hello SiteSphere! I'd like to talk about a website for my business.",
  },
  {
    slug: "local-seo",
    name: "Local SEO",
    shortName: "Local SEO",
    title: "Local SEO Services in Pakistan | SiteSphere",
    metaDescription:
      "Local SEO for businesses in Pakistan: rank in Google Maps and page-one results for the searches that bring people to your door, in your city and nearby areas.",
    h1: "Local SEO that gets you found in your city",
    intro:
      "When someone nearby searches for what you sell, your business should be one of the first names they see. SiteSphere's local SEO work helps you rank in the map results and on page one for the searches that bring people to your door, in your city and the neighbourhoods around it.",
    includes: [
      "Keyword and competitor research",
      "Service and location pages",
      "On-page SEO for every page",
      "Citations and consistent listings",
      "LocalBusiness and FAQ schema",
      "Monthly rank tracking",
    ],
    benefits: [
      {
        title: "Found before competitors",
        body: "Service and area pages are built around the exact searches your customers type, so more people find you before they find the shop down the road.",
      },
      {
        title: "Listings that agree with each other",
        body: "Your name, address and phone number are kept consistent across directories, which helps search engines trust and rank your business.",
      },
      {
        title: "Progress you can see",
        body: "Rankings are tracked month by month and reported plainly, so you know what moved and what is being worked on next.",
      },
    ],
    process: [
      {
        title: "Audit",
        body: "We check your current rankings, map listing, reviews, site speed and what nearby competitors are doing better.",
      },
      {
        title: "Plan",
        body: "We agree on the services, areas and searches to target, and the one action each page should drive: a call, a booking or a visit.",
      },
      {
        title: "Build and fix",
        body: "Service and location pages are written and optimised, listings are corrected, and technical issues that block indexing are fixed.",
      },
      {
        title: "Grow",
        body: "Every month: further SEO work, new content, review generation and a short report on calls, bookings and rankings.",
      },
    ],
    faqs: [
      {
        q: "Can you help us rank in our city and nearby areas?",
        a: "Yes, that is at the heart of what we do. We build pages for each service and area you cover, optimise your Google Business Profile, fix your listings across directories and track rankings month by month.",
      },
      {
        q: "When will we see results from SEO?",
        a: "Fixes to your profile and site speed often show up within weeks. Ranking for competitive searches usually takes three to six months of steady work. Your monthly report shows exactly what moved.",
      },
      {
        q: "Do we need a website for local SEO?",
        a: "A website gives local SEO somewhere to send people and pages to rank for each service. If you do not have one yet, we can start with your Google Business Profile and build the site alongside it.",
      },
      {
        q: "Will you guarantee a number one ranking?",
        a: "No honest agency can guarantee a specific position, because rankings depend on competitors and on Google itself. What we commit to is the work, the tracking and a clear monthly report on what changed.",
      },
    ],
    whatsappMessage:
      "Hello SiteSphere! I'd like to talk about local SEO for my business.",
  },
  {
    slug: "google-business-profile",
    name: "Google Business Profile management",
    shortName: "Google Business Profile",
    title: "Google Business Profile Management in Pakistan | SiteSphere",
    metaDescription:
      "Google Business Profile setup and management for local businesses in Pakistan: categories, services, photos, posts, reviews and Q&A kept active and accurate.",
    h1: "Google Business Profile management in Pakistan",
    intro:
      "Your Google Business Profile is often seen before your website: it is the listing with your hours, photos, reviews and directions in Google Search and Maps. SiteSphere sets it up properly, keeps it active and helps you earn a steady flow of reviews, so the profile earns the call, not just the impression.",
    includes: [
      "Full profile optimisation",
      "Categories, services and areas",
      "Regular posts and photos",
      "Review request system",
      "Review reply templates",
      "Q&A management",
    ],
    benefits: [
      {
        title: "Accurate where it matters",
        body: "Categories, services, service areas and hours are set up correctly, so Google shows your business for the right searches and customers are never sent to a closed shop.",
      },
      {
        title: "Reviews that keep coming",
        body: "A simple review request system and reply templates help satisfied customers leave reviews and make sure every review gets a response.",
      },
      {
        title: "A profile that stays alive",
        body: "Regular posts and fresh photos show Google and customers that the business is active, instead of a listing that has not changed in a year.",
      },
    ],
    process: [
      {
        title: "Audit",
        body: "We review your current profile, categories, photos, reviews and how nearby competitors present themselves in Maps.",
      },
      {
        title: "Set up properly",
        body: "Categories, services, areas, hours and business details are corrected and completed, and the profile is linked to your website.",
      },
      {
        title: "Reviews and content",
        body: "We put a review request system in place, prepare reply templates, and start a rhythm of posts and photos.",
      },
      {
        title: "Monthly upkeep",
        body: "Q&A is monitored, details are kept current, and you get a short report on calls, direction requests and review growth.",
      },
    ],
    faqs: [
      {
        q: "Why does my business not show up on Google Maps?",
        a: "Common reasons are an incomplete or unverified profile, wrong categories, inconsistent name, address and phone details across the web, or few reviews compared with nearby competitors. An audit shows which of these is holding you back.",
      },
      {
        q: "What does profile management include each month?",
        a: "Regular posts and photos, review monitoring with reply templates, Q&A management, keeping hours and services current, and a short report on how customers found and contacted you.",
      },
      {
        q: "Can you remove a bad review?",
        a: "Reviews that break Google's policies can be reported for removal, but genuine negative reviews cannot be deleted. The practical answer is a steady flow of new reviews and a calm, helpful reply to every one.",
      },
      {
        q: "Do we need a website as well?",
        a: "A profile works on its own, but a website gives customers your full services and booking options, and gives Google more to rank. The two work best together and can be set up in either order.",
      },
    ],
    whatsappMessage:
      "Hello SiteSphere! I'd like help with my Google Business Profile.",
  },
  {
    slug: "custom-business-systems",
    name: "Custom business systems",
    shortName: "Custom business systems",
    title: "Custom Business Systems: POS, Booking & Accounting | SiteSphere",
    metaDescription:
      "Custom software for local businesses in Pakistan: point of sale, booking, tailor order management and accounting systems built around how your business actually runs.",
    h1: "Custom business systems for how you actually work",
    intro:
      "Registers, notebooks and scattered spreadsheets work until they do not: stock goes missing, bookings clash and month-end accounts take days. SiteSphere builds custom business systems around your real workflow, including point of sale, booking, tailor order management and accounting, so the software fits the business instead of the other way round.",
    includes: [
      "Point of sale and invoicing",
      "Appointment and booking management",
      "Tailor orders, measurements and delivery tracking",
      "Accounting, expenses and reports",
      "Stock and inventory tracking",
      "Staff roles and access control",
    ],
    benefits: [
      {
        title: "One place for daily work",
        body: "Sales, bookings, orders and payments live in one system your team can open on a phone or computer, instead of being split across registers and chat threads.",
      },
      {
        title: "Fewer costly mistakes",
        body: "Stock levels, due dates and balances update as work happens, so double bookings, forgotten orders and missing items are caught early.",
      },
      {
        title: "Reports without the scramble",
        body: "Daily sales, outstanding balances and expense summaries are ready when you ask, not after a weekend of adding up receipts.",
      },
    ],
    process: [
      {
        title: "Understand the workflow",
        body: "We sit with how your business runs today: how orders come in, how money is recorded, and where things get lost.",
      },
      {
        title: "Scope and proposal",
        body: "You get a written proposal with a fixed scope: the screens, reports and user roles included, and what is deliberately left for later.",
      },
      {
        title: "Build in stages",
        body: "The system is built in usable stages with a preview you can try, so feedback comes from real use, not guesswork.",
      },
      {
        title: "Train and support",
        body: "Your team is trained on the system, and support continues after launch as the business grows into it.",
      },
    ],
    faqs: [
      {
        q: "What kinds of systems can you build?",
        a: "Point of sale and invoicing, appointment and booking management, tailor order and measurement tracking, accounting and expense records, and stock tracking. If your workflow is specific, the system is scoped around it.",
      },
      {
        q: "We are a small business. Is custom software worth it?",
        a: "It depends on where time and money are leaking. The audit looks at your current process first; if a simpler tool does the job, we will say so instead of selling you a build.",
      },
      {
        q: "Can the system connect with our website?",
        a: "Yes. Bookings or orders taken on your website can flow into the same system your team uses in the shop, so nothing is copied by hand.",
      },
      {
        q: "Who owns the system and the data?",
        a: "You do. Your business data is yours, and ownership of the system is set out in the proposal before work begins.",
      },
    ],
    whatsappMessage:
      "Hello SiteSphere! I'd like to talk about a custom system for my business.",
  },
  {
    slug: "ugc-ads",
    name: "UGC video ads",
    shortName: "UGC ads",
    title: "UGC Video Ads for Local Businesses in Pakistan | SiteSphere",
    metaDescription:
      "UGC video ads for local businesses in Pakistan: short, phone-shot videos of real people recommending your business, made for Reels, TikTok and YouTube Shorts.",
    h1: "UGC video ads that feel like a friend's tip",
    intro:
      "UGC ads are short, phone-shot videos of real people using and recommending your business. They feel like a friend's tip, not an advert, which is why they stop the scroll on Reels, TikTok and Shorts. SiteSphere writes the hooks and scripts, sources and briefs creators, films at your location and edits versions ready to run as ads to people near your business.",
    includes: [
      "Hook and script writing",
      "Creator sourcing and briefing",
      "Filming at your location",
      "Edits for Reels, TikTok and Shorts",
      "Captions, subtitles and cut-downs",
      "Multiple hooks per video for testing",
    ],
    benefits: [
      {
        title: "Watched to the end",
        body: "A real person showing the real place, staff and result holds attention better than a polished advert, and viewers who finish the video are the ones who call.",
      },
      {
        title: "Made for testing",
        body: "Multiple hooks are filmed per video, so campaigns can test which opening earns the most calls and bookings instead of guessing.",
      },
      {
        title: "Local by design",
        body: "Videos are made to run to people within reach of your business, so views turn into visits, calls and WhatsApp messages, not just likes from another city.",
      },
    ],
    process: [
      {
        title: "Plan the angle",
        body: "We agree on the offer, the customer it is for and the hooks worth testing, based on what makes people choose you.",
      },
      {
        title: "Script and creators",
        body: "Hooks and scripts are written, and creators are sourced and briefed so the video sounds natural, not read from a page.",
      },
      {
        title: "Film and edit",
        body: "Filming happens at your location. Edits are cut for Reels, TikTok and Shorts with captions, subtitles and shorter cut-downs.",
      },
      {
        title: "Run and learn",
        body: "Videos can be handed over for you to post and boost, or run as managed campaigns with reporting on calls and bookings.",
      },
    ],
    faqs: [
      {
        q: "What are UGC ads, and do they work for local businesses?",
        a: "UGC ads are short, phone-shot videos of real people talking about your business, like a friend's recommendation. They often outperform polished adverts on Instagram, TikTok and YouTube Shorts because they feel trustworthy, especially when the creator shows the real place, the real staff and the real result.",
      },
      {
        q: "Do you run the ads, or only make the videos?",
        a: "Both, or either. We can produce UGC videos for you to post and boost yourself, or handle the whole campaign: scripts, creators, editing, targeting people near your business, budget management and monthly reporting on calls and bookings.",
      },
      {
        q: "Do we need to appear on camera ourselves?",
        a: "No. Creators are sourced and briefed to present your business, and filming is done at your location so the place itself is part of the story. Owners who want to appear are welcome, but it is not required.",
      },
      {
        q: "How many videos do we get?",
        a: "That is set in the proposal, along with the hooks and cut-downs included. Multiple hooks per video are standard, because testing openings is how a campaign finds what works.",
      },
    ],
    whatsappMessage:
      "Hello SiteSphere! I'd like to talk about UGC video ads for my business.",
  },
];

export function getServicePage(slug: string): ServicePageData {
  const page = servicePages.find((service) => service.slug === slug);
  if (!page) throw new Error(`Unknown service page: ${slug}`);
  return page;
}

export function serviceMetadata(service: ServicePageData) {
  const url = `https://www.sitesphere.me/services/${service.slug}`;
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url,
      type: "website" as const,
      siteName: "SiteSphere",
      images: [
        {
          url: "https://www.sitesphere.me/logo-mark.png",
          width: 1040,
          height: 225,
          alt: "SiteSphere",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: service.title,
      description: service.metaDescription,
      images: ["https://www.sitesphere.me/logo-mark.png"],
    },
  };
}
