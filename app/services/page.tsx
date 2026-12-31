import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { LinkButton } from "@/app/components/ui/button";
import { whatsappHref } from "@/app/lib/site";
import { servicePages } from "@/app/lib/service-pages";

export const metadata: Metadata = {
  title: "Services for Local Businesses in Pakistan | SiteSphere",
  description:
    "SiteSphere services for local businesses in Pakistan: website design, local SEO, Google Business Profile management, custom business systems and UGC video ads.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services for Local Businesses in Pakistan | SiteSphere",
    description:
      "Website design, local SEO, Google Business Profile management, custom business systems and UGC video ads for local businesses in Pakistan.",
    url: "https://www.sitesphere.me/services",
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
    title: "Services for Local Businesses in Pakistan | SiteSphere",
    description:
      "Website design, local SEO, Google Business Profile management, custom business systems and UGC video ads for local businesses in Pakistan.",
    images: ["https://www.sitesphere.me/logo-mark.png"],
  },
};

export default function ServicesPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SiteSphere services",
    itemListElement: servicePages.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: service.name,
      url: `https://www.sitesphere.me/services/${service.slug}`,
      item: {
        "@type": "Service",
        name: service.name,
        url: `https://www.sitesphere.me/services/${service.slug}`,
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
                Services
              </span>
            </nav>

            <h1 className="mt-8 max-w-[52rem] text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
              Services for local businesses in Pakistan
            </h1>
            <p className="mt-6 max-w-[44rem] text-pretty text-lg leading-relaxed text-ink-soft">
              One team handles your website, your search rankings, your reviews and
              your ads. Nothing gets lost between four different suppliers, and
              every piece is measured by the same thing: new customers. Start with
              a free audit, then a written proposal with a fixed scope and cost.
            </p>

            <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {servicePages.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col rounded-[var(--radius-panel)] bg-card p-7 shadow-[0_1px_0_var(--color-line)] transition-shadow hover:shadow-lift"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="text-xl font-bold tracking-[-0.025em]">
                        {service.name}
                      </span>
                      <ArrowRight
                        className="size-5 shrink-0 text-cobalt transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-3 text-pretty text-[0.9375rem] text-ink-soft">
                      {service.metaDescription}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-12 max-w-[44rem] text-pretty text-ink-soft">
              SiteSphere also runs paid ads and social media, speed and technical
              SEO, conversion tracking, and ongoing care and growth. See the full
              list on the{" "}
              <Link
                href="/#services"
                className="font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
              >
                homepage services section
              </Link>
              , and examples of our work on the{" "}
              <Link
                href="/portfolio"
                className="font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
              >
                portfolio page
              </Link>
              .
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton
                href={whatsappHref(
                  "Hello SiteSphere! I'd like to talk about my business."
                )}
                target="_blank"
                rel="noreferrer"
                size="lg"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Message us on WhatsApp
              </LinkButton>
              <LinkButton href="/#contact" variant="secondary" size="lg">
                Book a strategy call
              </LinkButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
