export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Optional link, e.g. the LinkedIn recommendation. */
  href?: string;
};

/**
 * Real quotes only, e.g. copied (with permission) from LinkedIn recommendations.
 * The section stays hidden on the site until at least one is added.
 *
 * Example:
 * {
 *   quote: "Vijay took over our backend and ...",
 *   name: "Full Name",
 *   role: "Engineering Manager, Company",
 *   href: "https://www.linkedin.com/in/your-profile/details/recommendations/",
 * },
 */
export const testimonials: Testimonial[] = [];
