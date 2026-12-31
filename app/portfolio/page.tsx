import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { LinkButton } from "@/app/components/ui/button";
import { whatsappHref } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Portfolio: Websites & Products by SiteSphere",
  description:
    "Selected work by SiteSphere: websites for local businesses in Pakistan and products we have built, including Mars Mobile Accessories, Saeed Dental Care, CheckMyDomain and StudyBuddy.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio: Websites & Products by SiteSphere",
    description:
      "Websites for local businesses in Pakistan and products built by SiteSphere, including Mars Mobile Accessories, Saeed Dental Care, CheckMyDomain and StudyBuddy.",
    url: "https://www.sitesphere.me/portfolio",
    type: "website",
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
    card: "summary_large_image",
    title: "Portfolio: Websites & Products by SiteSphere",
    description:
      "Websites for local businesses in Pakistan and products built by SiteSphere, including Mars Mobile Accessories, Saeed Dental Care, CheckMyDomain and StudyBuddy.",
    images: ["https://www.sitesphere.me/logo-mark.png"],
  },
};

type PortfolioItem = {
  name: string;
  kind: string;
  description: string;
  href?: string;
  demo?: boolean;
};

const items: PortfolioItem[] = [
  {
    name: "Mars Mobile Accessories",
    kind: "Local business website",
    description:
      "A website for a mobile accessories business, presenting its products and giving customers a direct way to get in touch. Built as a fast, mobile-first site for shoppers browsing on their phones.",
    href: "https://mars-mobile-accessories.vercel.app/",
  },
  {
    name: "Saeed Dental Care",
    kind: "Clinic website with WhatsApp booking",
    description:
      "A website for a dental clinic in Faisalabad with services presented clearly and appointment booking handled through WhatsApp, the channel its patients already use. Designed so a patient can go from search to booking in a few taps.",
    href: "https://dental-clinic-nine-tau.vercel.app/",
  },
  {
    name: "CheckMyDomain",
    kind: "AI product",
    description:
      "A live AI-powered domain tool that helps people check and explore domain name ideas for their next project. Built and run by our team as a working product, not a mockup.",
    href: "https://checkmydomain.me",
  },
  {
    name: "StudyBuddy",
    kind: "AI-powered EdTech platform",
    description:
      "An AI-powered EdTech platform focused on peer-to-peer learning, collaboration, communities, mentorship, learning insights and gamification. Students study together in live rooms and use AI tools for notes, summaries and quizzes.",
    href: "https://study-buddy-mu-nine.vercel.app",
  },
  {
    name: "Farooqi Dental",
    kind: "Demo website",
    description:
      "A demo website concept with 3D elements, prepared to show how a dental clinic site could look and feel. This is a demonstration build, not a live client website.",
    demo: true,
  },
];

export default function PortfolioPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SiteSphere portfolio",
    itemListElement: items
      .filter((item) => item.href)
      .map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: item.href,
        item: {
          "@type": "CreativeWork",
          name: item.name,
          url: item.href,
        },
      })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span aria-current="page" className="font-medium text-ink">
                Portfolio
              </span>
            </nav>

            <h1 className="mt-8 max-w-[52rem] text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
              Websites and products we have built
            </h1>
            <p className="mt-6 max-w-[44rem] text-pretty text-lg leading-relaxed text-ink-soft">
              A selection of live work: websites for local businesses in Pakistan
              and products our team has built and runs. Open any project to see it
              as customers do.
            </p>

            <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col rounded-[var(--radius-panel)] bg-card p-7 shadow-[0_1px_0_var(--color-line)]"
                >
                  <p className="text-sm font-semibold tracking-wide text-cobalt uppercase">
                    {item.kind}
                    {item.demo ? " · Demo" : ""}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em]">{item.name}</h2>
                  <p className="mt-3 flex-1 text-pretty text-[0.9375rem] text-ink-soft">
                    {item.description}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
                    >
                      Visit {item.name}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-6 text-sm font-medium text-ink-faint">
                      Demo build, not published as a live client site.
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-16 rounded-[var(--radius-panel)] bg-ink px-7 py-10 text-paper sm:px-10">
              <h2 className="max-w-[36rem] text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">
                Want a website like these for your business?
              </h2>
              <p className="mt-4 max-w-[36rem] text-pretty text-paper/70">
                Start with a free audit of how your business shows up online, then
                a written proposal with a fixed scope and cost. See our{" "}
                <Link
                  href="/services/website-design"
                  className="font-semibold text-paper underline decoration-paper/40 underline-offset-4 transition-colors hover:decoration-paper"
                >
                  website design service
                </Link>{" "}
                or browse{" "}
                <Link
                  href="/services"
                  className="font-semibold text-paper underline decoration-paper/40 underline-offset-4 transition-colors hover:decoration-paper"
                >
                  all services
                </Link>
                .
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton
                  href={whatsappHref(
                    "Hello SiteSphere! I saw your portfolio and I'd like a website for my business."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  variant="inverse"
                  size="lg"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  Message us on WhatsApp
                </LinkButton>
                <LinkButton href="/#contact" variant="secondary" size="lg" className="border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink">
                  Book a strategy call
                </LinkButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
