import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { LinkButton } from "./ui/button";
import { whatsappHref } from "@/app/lib/site";
import { servicePages, type ServicePageData } from "@/app/lib/service-pages";

export default function ServicePage({ service }: { service: ServicePageData }) {
  const url = `https://www.sitesphere.me/services/${service.slug}`;
  const related = servicePages.filter((item) => item.slug !== service.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    description: service.metaDescription,
    url,
    provider: { "@id": "https://www.sitesphere.me/#organization" },
    areaServed: { "@type": "Country", name: "Pakistan" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.sitesphere.me/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://www.sitesphere.me/services",
      },
      { "@type": "ListItem", position: 3, name: service.shortName, item: url },
    ],
  };

  return (
    <>
      {[serviceSchema, faqSchema, breadcrumbSchema].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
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
              <Link href="/services" className="transition-colors hover:text-ink">
                Services
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span aria-current="page" className="font-medium text-ink">
                {service.shortName}
              </span>
            </nav>

            <h1 className="mt-8 max-w-[52rem] text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
              {service.h1}
            </h1>
            <p className="mt-6 max-w-[44rem] text-pretty text-lg leading-relaxed text-ink-soft">
              {service.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <LinkButton
                href={whatsappHref(service.whatsappMessage)}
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

        <section aria-labelledby="includes-title" className="border-t border-line py-16 sm:py-24">
          <div className="mx-auto grid max-w-[76rem] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:px-8">
            <div>
              <h2
                id="includes-title"
                className="text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em]"
              >
                What is included
              </h2>
              <ul className="mt-8 grid gap-x-8 gap-y-3 text-[0.9375rem] text-ink-soft sm:grid-cols-2 lg:grid-cols-1">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-cobalt"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-8">
              {service.benefits.map((benefit) => (
                <div key={benefit.title}>
                  <h3 className="text-xl font-bold tracking-[-0.025em]">{benefit.title}</h3>
                  <p className="mt-2 max-w-[38rem] text-pretty text-ink-soft">{benefit.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="process-title" className="border-t border-line py-16 sm:py-24">
          <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
            <h2
              id="process-title"
              className="text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em]"
            >
              How it works
            </h2>
            <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((step, i) => (
                <li key={step.title}>
                  <span className="grid size-11 place-items-center rounded-full bg-cobalt text-sm font-bold tabular-nums text-paper">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-[-0.025em]">{step.title}</h3>
                  <p className="mt-2 text-pretty text-[0.9375rem] text-ink-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="border-t border-line py-16 sm:py-24">
          <div className="mx-auto grid max-w-[76rem] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20 lg:px-8">
            <div>
              <h2
                id="faq-title"
                className="text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em]"
              >
                Questions about {service.shortName.toLowerCase()}
              </h2>
              <p className="mt-5 max-w-[28rem] text-lg text-ink-soft">
                Something else on your mind?{" "}
                <a
                  href={whatsappHref(service.whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
                >
                  Ask us on WhatsApp
                </a>
                .
              </p>
            </div>
            <div className="border-t border-line">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-line">
                  <summary className="cursor-pointer list-none py-5 text-lg font-bold tracking-[-0.02em] transition-colors hover:text-cobalt [&::-webkit-details-marker]:hidden">
                    {faq.q}
                  </summary>
                  <p className="max-w-[42rem] pb-6 text-pretty text-ink-soft">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="related-title" className="border-t border-line py-16 sm:py-24">
          <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
            <h2
              id="related-title"
              className="text-balance text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em]"
            >
              Related services
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[var(--radius-panel)] bg-card px-6 py-5 shadow-[0_1px_0_var(--color-line)] transition-shadow hover:shadow-lift"
                  >
                    <span className="text-lg font-bold tracking-[-0.025em]">{item.name}</span>
                    <ArrowRight
                      className="size-5 shrink-0 text-cobalt transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-ink-soft">
              See examples of our work on the{" "}
              <Link
                href="/portfolio"
                className="font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
              >
                portfolio page
              </Link>
              , or go back to the{" "}
              <Link
                href="/"
                className="font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 transition-colors hover:decoration-cobalt"
              >
                homepage
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
