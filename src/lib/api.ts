import type {
  BlogPost,
  CalculatorMeta,
  InquiryPayload,
  InquiryResponse,
  ProjectSummary,
  SiteConfig,
  SolarEstimate,
  Testimonial,
} from "@/types/api";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "/api").replace(/\/$/, "");

type CollectionResponse<T> = {
  items: T[];
};

const buildUrl = (path: string) => `${API_BASE_URL}${path}`;

const extractErrorMessage = async (response: Response) => {
  try {
    const errorBody = (await response.json()) as { message?: string };
    return errorBody.message ?? `${response.status} ${response.statusText}`;
  } catch {
    return `${response.status} ${response.statusText}`;
  }
};

const request = async <T>(path: string, init?: RequestInit) => {
  const response = await fetch(buildUrl(path), {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }

  return (await response.json()) as T;
};

export const api = {
  getBlogPosts: async () => {
    const response = await request<CollectionResponse<BlogPost>>("/blog-posts");
    return response.items;
  },
  getCalculatorMeta: () => request<CalculatorMeta>("/calculator/meta"),
  getProjects: async (type?: string) => {
    const searchParams = new URLSearchParams();

    if (type && type !== "All") {
      searchParams.set("type", type);
    }

    const response = await request<CollectionResponse<ProjectSummary>>(
      `/projects${searchParams.toString() ? `?${searchParams.toString()}` : ""}`,
    );
    return response.items;
  },
  getSiteConfig: () => request<SiteConfig>("/site-config"),
  getSolarEstimate: (bill: number, city: string) =>
    request<SolarEstimate>(
      `/calculator/estimate?${new URLSearchParams({
        bill: String(bill),
        city,
      }).toString()}`,
    ),
  getTestimonials: async () => {
    const response = await request<CollectionResponse<Testimonial>>("/testimonials");
    return response.items;
  },
  submitInquiry: (payload: InquiryPayload) =>
    request<InquiryResponse>("/inquiries", {
      body: JSON.stringify(payload),
      method: "POST",
    }),
};
