import { useMemo, useState } from 'react'
import BlogCard from '../components/BlogCard.jsx'
import { blogs, blogCategories } from '../data/blogs.js'

export default function Blog() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = useMemo(() => {
    return blogs.filter((b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) &&
      (cat === 'All' || b.category === cat)
    )
  }, [query, cat])

  return (
    <div className="blog-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Stories from the road</span>
          <h1>Travel Blog</h1>
          <p>Guides, tips, and destination inspiration from writers who\u2019ve been there.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-toolbar">
            <input
              type="text" placeholder="Search articles..."
              value={query} onChange={(e) => setQuery(e.target.value)}
              className="filter-input"
            />
            <div className="chip-group">
              {blogCategories.map((c) => (
                <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-3">
            {filtered.map((b) => <BlogCard key={b.id} post={b} />)}
          </div>
          {filtered.length === 0 && <p className="no-results">No articles match your search.</p>}
        </div>
      </section>

      <style>{`
        .blog-toolbar { display: flex; flex-direction: column; gap: 16px; margin-bottom: 34px; }
        .filter-input { padding: 12px 18px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-alt); color: var(--text); font-size: 14px; max-width: 360px; }
        .chip-group { display: flex; gap: 8px; flex-wrap: wrap; }
        .chip { padding: 8px 16px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-alt); font-size: 12.5px; font-weight: 600; color: var(--text-muted); }
        .chip.active { background: var(--coral-500); border-color: var(--coral-500); color: #fff; }
        .no-results { text-align: center; color: var(--text-muted); margin-top: 40px; }
      `}</style>
    </div>
  )
}
