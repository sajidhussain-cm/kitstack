export const SITE_URL = "https://stackloria.vercel.app";
export const SITE_NAME = "Stackloria";

// Splits the site name for the two-tone wordmark (the "loria" ending is
// set in crimson italic serif). Names that do not end in "loria" render
// in one piece.
export function wordmarkParts(name) {
  const n = name || SITE_NAME;
  if (n.toLowerCase().endsWith("loria") && n.length > 5) {
    return { head: n.slice(0, -5), tail: n.slice(-5) };
  }
  return { head: n, tail: "" };
}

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
