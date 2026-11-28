export const SITE_URL = "https://stackloria.vercel.app";
export const SITE_NAME = "Stackloria";

export const CATEGORIES = {
  reviews: { slug: "reviews", label: "Reviews", chip: "rev" },
  comparisons: { slug: "comparisons", label: "Comparisons", chip: "cmp" },
  tutorials: { slug: "tutorials", label: "Tutorials", chip: "tut" },
  "free-tools": { slug: "free-tools", label: "Free Tools", chip: "free" },
  latest: { slug: "latest", label: "Latest", chip: "blue" },
};

export const NAV = [
  { slug: "tools", label: "Tools", href: "/tools" },
  { slug: "latest", label: "Latest", href: "/category/latest" },
  { slug: "reviews", label: "Reviews", href: "/category/reviews" },
  { slug: "comparisons", label: "Comparisons", href: "/category/comparisons" },
  { slug: "tutorials", label: "Tutorials", href: "/category/tutorials" },
  { slug: "free-tools", label: "Free Tools", href: "/category/free-tools" },
];
