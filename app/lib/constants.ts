import type { Metadata } from "next";

export type PageSlug =
  | "home"
  | "aboutus"
  | "services"
  | "contactus"
  | "notfound";
export type PageMetadataMap = Record<PageSlug, Metadata>;

export const pageMetadata: PageMetadataMap = {
  home: {
    title: "Platter | Home",
    description: "Welcome to Platter, the Next.js app for showcasing content.",
  },
  aboutus: {
    title: "Platter | About Us",
    description:
      "Learn how Platter helps restaurants manage menus, tables, orders, and daily operations.",
    openGraph: {
      title: "Platter | About Us",
      description:
        "Learn how Platter helps restaurants manage menus, tables, orders, and daily operations.",
      type: "website",
    },
  },
  services: {
    title: "Platter | Services",
    description:
      "Explore how Platter supports restaurant teams with menu, table, order, and reporting workflows.",
    openGraph: {
      title: "Platter | Services",
      description:
        "Explore how Platter supports restaurant teams with menu, table, order, and reporting workflows.",
      type: "website",
    },
  },
  contactus: {
    title: "Platter | Contact Us",
    description: "Get in touch with Platter for support and questions.",
    openGraph: {
      title: "Platter | Contact Us",
      description: "Get in touch with Platter for support and questions.",
      type: "website",
    },
  },
  notfound: {
    title: "Platter | 404 Not Found",
    description: "The page you are looking for cannot be found.",
    openGraph: {
      title: "Platter | 404 Not Found",
      description: "The page you are looking for cannot be found.",
      type: "website",
    },
  },
};

export const homeMetadata = pageMetadata.home;
export const aboutMetadata = pageMetadata.aboutus;
export const servicesMetadata = pageMetadata.services;
export const contactMetadata = pageMetadata.contactus;
export const notFoundMetadata = pageMetadata.notfound;
