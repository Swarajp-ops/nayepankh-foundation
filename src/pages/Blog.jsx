import { Link } from "react-router-dom";

const posts = [
  {
    slug: "campus-drive",
    title: "Campus Donation Drive",
    excerpt: "How the foundation organized a successful drive.",
  },
  {
    slug: "reading-camp",
    title: "Reading Camp Updates",
    excerpt: "A story from the weekly learning program.",
  },
];

export default function Blog() {
  return (
    <main className="section">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">Blog</span>
          <h2>News and updates</h2>
        </div>
        <div className="testimonial-grid">
          {posts.map((p) => (
            <article className="glass-card blog-card" key={p.slug}>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <Link to={`/blog/${p.slug}`}>Read more</Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}