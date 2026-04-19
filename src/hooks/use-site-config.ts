import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api";
import type { SiteConfig } from "@/types/api";

const fallbackSiteConfig: SiteConfig = {
  address: {
    city: "Bangalore",
    country: "India",
    line1: "123 Solar Park, Whitefield",
    postalCode: "560066",
    state: "Karnataka",
  },
  brandName: "Sarva Solar",
  companyName: "Sarva Solar Power",
  email: "info@sarvasolar.com",
  hero: {
    annualSavingsHighlight: 100000,
    monthlySavingsExample: 2847,
    stats: [
      { icon: "zap", label: "Installations", value: "500+" },
      { icon: "trending-up", label: "Customer Savings", value: "INR 12Cr+" },
      { icon: "shield", label: "Warranty", value: "25 Yr" },
    ],
  },
  phone: "+91 98765 43210",
  phoneE164: "+919876543210",
  serviceAreas: ["Bangalore", "Chennai", "Hyderabad", "Kochi", "Mysore", "Coimbatore"],
  support: {
    responseTimeHours: 24,
  },
  tagline: "Powering a sustainable future",
  whatsappNumber: "919876543210",
};

export const useSiteConfig = () =>
  useQuery({
    initialData: fallbackSiteConfig,
    queryFn: api.getSiteConfig,
    queryKey: ["site-config"],
    staleTime: 5 * 60 * 1000,
  });
