"use client";

import { useMemo, useState } from "react";
import { TOOLS, TOOL_CATEGORIES, toolInitials } from "../lib/tools";
import { Stars } from "./ReviewBlocks";

const PRICING_FILTERS = ["All pricing", "Free", "Freemium", "Paid"];

export default function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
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
            className="btn btn-gold"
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
            <article className="tool-card" key={tool.name}>
              <div className="tool-top">
                <span className="tool-tile" style={{ background: tool.color }}>
                  {toolInitials(tool.name)}
                </span>
                <div className="tool-name-wrap">
                  <h3>{tool.name}</h3>
                  <span className="tool-cat">
                    {TOOL_CATEGORIES.find((c) => c.slug === tool.category)?.label}
                  </span>
                </div>
                <span className={`tool-badge ${tool.pricing.toLowerCase()}`}>{tool.pricing}</span>
              </div>
              <div className="tool-rating">
                <Stars rating={tool.rating} />
                <span className="tool-rating-num">{tool.rating.toFixed(1)}</span>
                <span className="tool-rating-label">Our rating</span>
              </div>
              <p className="tool-blurb">{tool.blurb}</p>
              <a
                className="tool-btn"
                href={tool.url}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                View Tool →
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
