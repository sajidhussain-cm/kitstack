import { TOOL_CATEGORIES, toolInitials } from "../lib/tools";
import { Stars } from "./ReviewBlocks";

export default function ToolCard({ tool }) {
  return (
    <article className="tool-card">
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
      <a className="tool-btn" href={tool.url} target="_blank" rel="sponsored nofollow noopener">
        View Tool →
      </a>
    </article>
  );
}
