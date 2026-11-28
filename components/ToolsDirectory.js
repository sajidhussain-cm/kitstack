"use client";

import { useMemo, useState } from "react";
import { TOOLS, TOOL_CATEGORIES } from "../lib/tools";
import ToolCard from "./ToolCard";

const PRICING_FILTERS = ["All pricing", "Free", "Freemium", "Paid"];

export default function ToolsDirectory({ initialQuery = "", initialCategory = "all" }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    TOOL_CATEGORIES.some((c) => c.slug === initialCategory) ? initialCategory : "all"
  );
  const [pricing, setPricing] = useState("All pricing");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (category === "free") {
        if (tool.pricing !== "Free") return false;
      } else if (category !== "all" && tool.category !== category) {
        return false;
      }
      if (pricing !== "All pricing" && tool.pricing !== pricing) return false;
      if (q && !`${tool.name} ${tool.blurb}`.toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => b.rating - a.rating);
  }, [query, category, pricing]);

  return (
    <>
      <div className="tools-search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="M16 16 21 21" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools — try “captions”, “voice”, “clips”…"
          aria-label="Search tools"
        />
      </div>

      <div className="tools-chips">
        {TOOL_CATEGORIES.map((c) => (
          <button
            key={c.slug}
            type="button"
            className={category === c.slug ? "on" : ""}
            onClick={() => setCategory(c.slug)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="tools-filters">
        <span className="tools-count">
          {results.length} tool{results.length === 1 ? "" : "s"}
        </span>
        <div className="tools-pricing">
          {PRICING_FILTERS.map((p) => (
            <button
              key={p}
              type="button"
              className={pricing === p ? "on" : ""}
              onClick={() => setPricing(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="tools-empty">
          <h2>No tools match that search</h2>
          <p>Try a shorter word, or clear the filters to browse the whole directory.</p>
          <button
            type="button"
            className="btn btn-blue"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setPricing("All pricing");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="tools-grid">
          {results.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      )}
    </>
  );
}
