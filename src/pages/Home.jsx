import { ArrowRight, School, HeartHandshake, HandCoins } from "lucide-react";
import { motion } from "framer-motion";
import { useDonation } from "../components/DonationModal";

const programs = [
  { icon: School, title: "Education Support", description: "Helping children with school support and mentoring." },
  { icon: HeartHandshake, title: "Community Care", description: "Awareness drives and people-first initiatives." },
  { icon: HandCoins, title: "Volunteer & Donate", description: "Contribute time, skills, and resources." },
];

const stories = [
  { title: "School Kit Drive", img: "https://images.unsplash.com/photo-1522677601730-66f7f8b6df7a?auto=format&fit=crop&w=1200&q=80" },
  { title: "Health Camp", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80" },
  { title: "Community Class", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80" },
];

const team = [
  { name: "Aarohi Deshmukh", role: "Founder" },
  { name: "Rahul Patil", role: "Program Lead" },
  { name: "Sneha Kulkarni", role: "Volunteer Head" },
];

export default function Home() {
  const { setOpen } = useDonation();

  return (
    <main>
      <section className="section hero">
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-copy"
          >
            <span className="hero-badge">Building brighter futures together</span>
            <h1>Giving every dream a stronger chance to fly.</h1>
            <p>
              NayePankh Foundation is presented as a modern, trustworthy platform for education, care, volunteer action, and community growth.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => setOpen(true)}>
                Become a Volunteer <ArrowRight size={18} />
              </button>
              <a className="btn btn-secondary" href="#programs">
                Explore Programs
              </a>
            </div>
          </motion.div>

          <div className="hero-visual glass-card" style={{ padding: "1.4rem", minHeight: 520 }}>
            <h3>Impact in motion</h3>
            <p>Use this hero for high-trust storytelling and premium visual rhythm.</p>
          </div>
        </div>
      </section>

      <section id="programs" className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Core programs</span>
            <h2>Clear service blocks for visitors and donors</h2>
            <p>These cards make the site easy to scan and ready for real content later.</p>
          </div>
          <div className="program-grid">
            {programs.map((p) => {
              const I = p.icon;
              return (
                <div className="program-card glass-card" key={p.title}>
                  <div className="program-icon">
                    <I size={26} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Gallery</span>
            <h2>Moments that build trust</h2>
            <p>Hover-ready image cards for campaigns and events.</p>
          </div>
          <div className="program-grid">
            {stories.map((s) => (
              <motion.div whileHover={{ y: -8, scale: 1.02 }} className="glass-card story-card" key={s.title}>
                <img
                  src={s.img}
                  alt={s.title}
                  style={{ width: "100%", borderRadius: 18, height: 220, objectFit: "cover" }}
                />
                <h3>{s.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Team</span>
            <h2>People behind the mission</h2>
          </div>
          <div className="testimonial-grid">
            {team.map((m) => (
              <div className="glass-card team-card" key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}