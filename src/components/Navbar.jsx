import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useDonation } from "./DonationModal";

const menuVariants = {
  hidden: { opacity: 0, y: -18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 26,
    },
  },
  exit: {
    opacity: 0,
    y: -18,
    scale: 0.98,
    transition: { duration: 0.18 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 + i * 0.06, duration: 0.22 },
  }),
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { setOpen: setDonate } = useDonation();

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <img
            src="/logo.jpg"
            alt="NayePankh Foundation logo"
            className="brand-logo"
          />
          <div className="brand-text-wrap">
            <span className="brand-text">NayePankh Foundation</span>
            <span className="brand-subtext">80G | 12A & UP GOVT. REGISTERED</span>
          </div>
        </Link>

        <nav className="nav-links-desktop">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/blog" onClick={closeMenu}>
            Blog
          </Link>
          <button
            type="button"
            onClick={() => {
              setDonate(true);
              closeMenu();
            }}
          >
            Donate
          </button>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: "inline-flex" }}
                >
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: "inline-flex" }}
                >
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <motion.div
              id="mobile-menu"
              className="mobile-menu glass-card"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {["Home", "Blog"].map((label, i) => (
                <motion.div
                  key={label}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    to={label === "Home" ? "/" : "/blog"}
                    onClick={closeMenu}
                    className="mobile-link"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                custom={2}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
              >
                <button
                  type="button"
                  className="mobile-donate"
                  onClick={() => {
                    setDonate(true);
                    closeMenu();
                  }}
                >
                  <Sparkles size={16} />
                  Donate
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}