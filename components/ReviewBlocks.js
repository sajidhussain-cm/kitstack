// Article-page blocks driven by post frontmatter:
//  - CompareHighlights: "best for" cards + a plan-style compare table
//    (shown on comparison posts that carry highlights/compare data)
//  - ReviewSummary: big editorial score, sub-score bars, pros & cons
//    (shown on posts that carry score + pros/cons data)
// All numbers are editorial ratings from the articles themselves —
// there are no user-review counts anywhere on this site.

export function Stars({ rating, size = 15 }) {
  // rating is out of 10; stars are out of 5.
  const value = Math.max(0, Math.min(5, rating / 2));
  return (
    <span className="stars" aria-label={`Rated ${rating} out of 10`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span className="star" key={i} style={{ width: size, height: size }}>
            <svg viewBox="0 0 24 24" width={size} height={size}>
              <path
                d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"
                fill="#d8dde8"
              />
              <clipPath id={`starc-${i}-${Math.round(value * 10)}`}>
                <rect x="0" y="0" width={24 * fill} height="24" />
              </clipPath>
              <path
                d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"
                fill="#e8a33d"
                clipPath={`url(#starc-${i}-${Math.round(value * 10)})`}
              />
            </svg>
          </span>
        );
      })}
    </span>
  );
}

function Thumb({ up }) {
  return (
    <svg
      className={`thumb-ic ${up ? "up" : "down"}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={up ? undefined : { transform: "scaleY(-1)" }}
      aria-hidden="true"
    >
      <path d="M2 21h3V9H2v12zm19-11a2 2 0 0 0-2-2h-6.3l.95-4.6.02-.3a1.5 1.5 0 0 0-.45-1.1L12.2 1 5.6 7.6A2 2 0 0 0 5 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.85-1.2l3-6.5A2 2 0 0 0 21 12v-2z" />
    </svg>
  );
}

export function CompareHighlights({ post }) {
  if (!post.highlights && !post.compare) return null;
  return (
    <div className="cmp-wrap">
      {Array.isArray(post.highlights) && post.highlights.length > 0 && (
        <>
          <h2 className="cmp-title">Highlights</h2>
          <div className="hl-grid">
            {post.highlights.map((h) => (
              <div className="hl-card" key={h.label}>
                <span className="hl-label">{h.label}</span>
                <span className="hl-tool">{h.tool}</span>
                <p>{h.why}</p>
              </div>
            ))}
          </div>
        </>
      )}
      {post.compare && Array.isArray(post.compare.columns) && (
        <>
          <h2 className="cmp-title">Compare the options</h2>
          <div className="table-wrap cmp-table-wrap">
            <table className="cmp-table">
              <thead>
                <tr>
                  <th></th>
                  {post.compare.columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {post.compare.rows.map((row) => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cmp-note">
            Prices checked Nov 2026 against each tool&apos;s pricing page. Ratings are our
            editorial ratings from this comparison.
          </p>
        </>
      )}
    </div>
  );
}

export function ReviewSummary({ post }) {
  const hasScore = post.score != null && post.score !== "";
  const hasProsCons =
    (Array.isArray(post.pros) && post.pros.length > 0) ||
    (Array.isArray(post.cons) && post.cons.length > 0);
  if (!hasScore || !hasProsCons) return null;
  const score = parseFloat(post.score);
  return (
    <div className="rev-wrap">
      <div className="rev-head">
        <div className="rev-score">
          <span className="rev-num">{post.score}</span>
          <span className="rev-of">/ 10</span>
        </div>
        <div className="rev-head-text">
          <span className="rev-label">Our editorial rating</span>
          {!Number.isNaN(score) && <Stars rating={score} size={17} />}
          <p>
            Our own rating from researching this tool — official documentation, pricing
            pages and real-world reports. Not a user-review average.
          </p>
        </div>
      </div>

      {Array.isArray(post.subscores) && post.subscores.length > 0 && (
        <div className="rev-bars">
          {post.subscores.map((s) => (
            <div className="rev-bar-row" key={s.label}>
              <span className="rev-bar-label">{s.label}</span>
              <span className="rev-bar-track">
                <span
                  className="rev-bar-fill"
                  style={{ width: `${Math.max(0, Math.min(100, s.score * 10))}%` }}
                />
              </span>
              <span className="rev-bar-num">{s.score}</span>
            </div>
          ))}
        </div>
      )}

      <div className="rev-pc">
        {Array.isArray(post.pros) && post.pros.length > 0 && (
          <div className="rev-col">
            <h3>Pros</h3>
            <ul>
              {post.pros.map((p) => (
                <li key={p}>
                  <Thumb up />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {Array.isArray(post.cons) && post.cons.length > 0 && (
          <div className="rev-col">
            <h3>Cons</h3>
            <ul>
              {post.cons.map((c) => (
                <li key={c}>
                  <Thumb up={false} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
