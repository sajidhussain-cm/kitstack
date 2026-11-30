import Link from "next/link";

export function Avatar({ post, size }) {
  return (
    <span
      className="avatar"
      style={{ background: post.avatarColor || "#3d465e", ...(size ? { width: size, height: size } : {}) }}
    >
      {post.initials}
    </span>
  );
}

export function PostCard({ post }) {
  return (
    <article className="card">
      <Link className="thumb" href={`/posts/${post.slug}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt={post.imageAlt || ""} loading="lazy" decoding="async" />
        <span className={`chip ${post.chip}`}>{post.categoryLabel}</span>
      </Link>
      <div className="card-body">
        <h3>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <div className="meta">
          <Avatar post={post} />
          <span className="aname">{post.author}</span>
          <span>·</span>
          <span>{post.displayDate}</span>
          <span className="read">{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}

export function TallCard({ post }) {
  return (
    <Link className="tall-card" href={`/posts/${post.slug}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image} alt={post.imageAlt || ""} loading="lazy" decoding="async" />
      <div className="tc-body">
        <span className={`chip ${post.chip}`}>{post.categoryLabel}</span>
        <h3>{post.title}</h3>
        <p className="tmeta">
          {post.author} · {post.readTime}
        </p>
      </div>
    </Link>
  );
}
