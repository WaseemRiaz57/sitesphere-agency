export const WHATSAPP_NUMBER = "923155741347";
export const CONTACT_EMAIL = "hello@sitesphere.tech";
// Fill these with the exact SiteSphere profile URLs when confirmed.
// They stay out of the footer and schema while empty, so no invented
// profile is ever linked.
export const INSTAGRAM_URL = "https://www.instagram.com/sitesphere.me/";
export const FACEBOOK_URL = "https://www.facebook.com/sitesphere.me/";

export const socialLinks = [
  { label: "Instagram", href: INSTAGRAM_URL },
  { label: "Facebook", href: FACEBOOK_URL },
].filter((link) => link.href.length > 0);

export function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "UGC ads", href: "/#ugc" },
  { label: "Industries", href: "/#industries" },
  { label: "Process", href: "/#process" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQ", href: "/#faq" },
];

export const serviceLinks = [
  { label: "All services", href: "/services" },
  { label: "Website design", href: "/services/website-design" },
  { label: "Local SEO", href: "/services/local-seo" },
  { label: "Google Business Profile", href: "/services/google-business-profile" },
  { label: "Custom business systems", href: "/services/custom-business-systems" },
  { label: "UGC ads", href: "/services/ugc-ads" },
];
