import { useParams, Navigate, Link } from 'react-router-dom'
import { blogs } from '../data/blogs.js'

export default function BlogPost() {
  const { id } = useParams()
  const post = blogs.find((b) => b.id === id)
  if (!post) return <Navigate to="/blog" replace />

  const related = blogs.filter((b) => b.id !== id).slice(0, 3)

  return (
    <div className="blog-post">
      <section className="pd-hero">
        <img src={post.image} alt={post.title} />
        <div className="pd-hero-overlay" />
        <div className="container pd-hero-content">
          <span className="stamp coral">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.date} · {post.readTime}</p>
        </div>
      </section>

      <section className="section">
        <div className="container post-layout">
          <article className="post-body card">
            <p className="lead">{post.excerpt}</p>
            <p>
              Every trip starts long before the plane takes off — in the small decisions about
              where to wander, what to skip, and which local recommendation to trust. This
              guide draws on notes gathered from travelers who\u2019ve made this exact journey,
              so you can spend less time planning and more time actually being there.
            </p>
            <p>
              Consider building in at least one unplanned day. Some of the best travel memories
              come from the detour, not the itinerary — a conversation with a shop owner, a
              wrong turn that leads to a better viewpoint, a meal recommended by a stranger.
            </p>
            <p>
              Whichever route you choose, pack light, keep copies of your documents, and give
              yourself permission to slow down. The place will still be beautiful even if you
              don\u2019t see everything on the list.
            </p>
            <Link to="/blog" className="btn btn-outline">← Back to Blog</Link>
          </article>

          <aside className="post-sidebar">
            <h4>More Stories</h4>
            {related.map((r) => (
              <Link key={r.id} to={`/blog/${r.id}`} className="post-related">
                <img src={r.image} alt={r.title} />
                <div>
                  <strong>{r.title}</strong>
                  <span>{r.readTime}</span>
                </div>
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <style>{`
        .pd-hero { position: relative; height: 42vh; min-height: 320px; display: flex; align-items: flex-end; }
        .pd-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .pd-hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,59,54,0.2), rgba(14,59,54,0.9)); }
        .pd-hero-content { position: relative; z-index: 1; color: #fff; padding-bottom: 36px; padding-top: 100px; }
        .pd-hero-content h1 { color: #fff; margin: 10px 0 6px; font-size: clamp(24px, 3.6vw, 38px); max-width: 720px; }
        .post-layout { display: grid; grid-template-columns: 1fr 300px; gap: 36px; align-items: start; }
        .post-body { padding: 36px; }
        .post-body .lead { font-family: var(--font-display); font-size: 19px; color: var(--text); margin-bottom: 20px; }
        .post-body p { font-size: 15px; line-height: 1.75; color: var(--text-muted); margin-bottom: 18px; }
        .post-body .btn { margin-top: 10px; }
        .post-sidebar h4 { margin-bottom: 16px; }
        .post-related { display: flex; gap: 12px; margin-bottom: 14px; align-items: center; }
        .post-related img { width: 60px; height: 60px; object-fit: cover; border-radius: var(--radius-sm); flex-shrink: 0; }
        .post-related strong { font-size: 13.5px; display: block; line-height: 1.3; }
        .post-related span { font-size: 11.5px; color: var(--text-muted); }
        @media (max-width: 900px) { .post-layout { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  )
}
