import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import Ugc from "./components/Ugc";
import Industries from "./components/Industries";
import Process from "./components/Process";
import Engagements from "./components/Engagements";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { CONTACT_EMAIL, socialLinks } from "./lib/site";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.sitesphere.me/#organization",
  name: "SiteSphere",
  url: "https://www.sitesphere.me",
  logo: "https://www.sitesphere.me/logo-mark.png",
  email: CONTACT_EMAIL,
  telephone: "+92-315-5741347",
  description:
    "Digital agency for local businesses in Pakistan: custom website design and development, local SEO, Google Business Profile management, UGC video ads and paid social campaigns.",
  areaServed: {
    "@type": "Country",
    name: "Pakistan",
  },
  ...(socialLinks.length > 0
    ? { sameAs: socialLinks.map((link) => link.href) }
    : {}),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92-315-5741347",
    email: CONTACT_EMAIL,
    contactType: "sales",
  },
  knowsAbout: [
    "Web design",
    "Web development",
    "Local SEO",
    "Technical SEO",
    "Google Business Profile",
    "UGC video ads",
    "Meta ads",
    "Google Ads",
    "TikTok ads",
    "Social media marketing",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Website design & development",
          description:
            "A custom site built around how your customers decide: clear services, real photos, and booking, call and WhatsApp buttons exactly where thumbs land.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Local SEO",
          description:
            "Rank in the map results and on page one for the searches that bring people to your door, in your city and the neighbourhoods around it.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Google Business Profile",
          description:
            "Your profile is often seen before your website. We set it up properly, keep it active and help you earn a steady flow of reviews.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UGC video ads",
          description:
            "Short, phone-shot videos of real people using and recommending your business. They feel like a friend's tip, not an advert, which is why they stop the scroll on Reels, TikTok and Shorts.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Paid ads & social media",
          description:
            "We run Meta, Google and TikTok campaigns aimed at people within reach of your business, and keep your social pages active between campaigns.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Speed & technical SEO",
          description:
            "Fast pages rank better and lose fewer visitors. We fix what slows you down and make sure search engines can read every page.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Conversion & tracking",
          description:
            "Traffic only matters if it turns into enquiries. We measure every call, form and WhatsApp message, then improve the pages that underperform.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Care & growth",
          description:
            "After launch we stay on: updates, backups and security, new content each month, and a short report that tells you what changed and why.",
        },
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Ugc />
        <Industries />
        <Process />
        <Engagements />
        <Faq />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
