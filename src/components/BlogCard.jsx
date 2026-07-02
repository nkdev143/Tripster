import { Link } from 'react-router-dom'

export default function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.id}`} className="blog-card card">
      <div className="blog-image">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="stamp blog-cat">{post.category}</span>
      </div>
      <div className="blog-body">
        <span className="blog-date">{post.date} · {post.readTime}</span>
        <h4>{post.title}</h4>
        <p>{post.excerpt}</p>
        <span className="read-more">Read Article →</span>
      </div>

      <style>{`
        .blog-card { display: block; transition: transform .3s ease, box-shadow .3s ease; }
        .blog-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-pop); }
        .blog-image { position: relative; height: 180px; overflow: hidden; }
        .blog-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
        .blog-card:hover .blog-image img { transform: scale(1.08); }
        .blog-cat { position: absolute; top: 14px; left: 14px; background: #fff; }
        .blog-body { padding: 18px 20px 20px; }
        .blog-date { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-muted); }
        .blog-body h4 { font-size: 17px; margin: 8px 0; line-height: 1.3; }
        .blog-body p { font-size: 13.5px; color: var(--text-muted); line-height: 1.5; margin-bottom: 14px; }
        .read-more { font-size: 13px; font-weight: 700; color: var(--coral-600); }
      `}</style>
    </Link>
  )
}
