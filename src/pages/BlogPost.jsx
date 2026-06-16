import { useParams, Link } from "react-router-dom";

const data = {
  "campus-drive": {
    title: "Campus Donation Drive",
    body: "A clean, mission-led post page for campaign storytelling.",
  },
  "reading-camp": {
    title: "Reading Camp Updates",
    body: "A simple example of a dynamic post detail page.",
  },
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = data[slug] || { title: "Post not found", body: "No content available." };

  return (
    <main className="section">
      <div className="container">
        <article className="glass-card" style={{ padding: "2rem" }}>
          <h1>{post.title}</h1>
          <p>{post.body}</p>
          <Link to="/blog">Back to blog</Link>
        </article>
      </div>
    </main>
  );
}