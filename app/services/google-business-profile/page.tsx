import type { Metadata } from "next";
import ServicePage from "@/app/components/ServicePage";
import { getServicePage, serviceMetadata } from "@/app/lib/service-pages";

const service = getServicePage("google-business-profile");

export const metadata: Metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}
