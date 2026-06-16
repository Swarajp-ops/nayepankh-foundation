import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const DonationContext = createContext();

export function useDonation() {
  return useContext(DonationContext);
}

const modalVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 26 },
  },
  exit: {
    opacity: 0,
    y: 24,
    scale: 0.96,
    transition: { duration: 0.18 },
  },
};

export default function DonationModalProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const formRef = useRef(null);
  const firstFieldRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open && firstFieldRef.current) {
      firstFieldRef.current.focus();
    }
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name");
    const amount = fd.get("amount");
    setStatus(
      `Thank you, ${name || "supporter"}. Your pledge of ₹${amount ||
        "0"} has been captured in this demo form.`
    );
    e.currentTarget.reset();
  };

  const value = { open, setOpen };

  return (
    <DonationContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="donation-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              className="donation-modal glass-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="donation-title"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <header className="donation-header">
                <div>
                  <h2 id="donation-title">Support NayePankh Foundation</h2>
                  <p>
                    Fill in your details and preferred amount. This is a
                    frontend-only form you can later connect to Razorpay,
                    Stripe, or your own backend.
                  </p>
                </div>
                <button
                  type="button"
                  className="donation-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close donation form"
                >
                  <X size={20} />
                </button>
              </header>

              <form
                ref={formRef}
                className="donation-form"
                onSubmit={handleSubmit}
              >
                <div className="donation-row">
                  <div className="field">
                    <label htmlFor="donation-name">Full name</label>
                    <input
                      id="donation-name"
                      name="name"
                      type="text"
                      ref={firstFieldRef}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="donation-email">Email</label>
                    <input
                      id="donation-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="donation-row">
                  <div className="field">
                    <label htmlFor="donation-phone">Phone</label>
                    <input
                      id="donation-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="donation-amount">Amount (₹)</label>
                    <input
                      id="donation-amount"
                      name="amount"
                      type="number"
                      min="100"
                      step="100"
                      placeholder="1000"
                      required
                    />
                    <div className="donation-presets">
                      {[500, 1000, 2500, 5000].map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => {
                            if (!formRef.current) return;
                            formRef.current.elements["amount"].value = a;
                          }}
                        >
                          ₹{a}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="donation-purpose">Purpose</label>
                  <select id="donation-purpose" name="purpose">
                    <option value="education">Education support</option>
                    <option value="health">Health & hygiene</option>
                    <option value="food">Food & essentials</option>
                    <option value="general">Wherever needed most</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="donation-message">
                    Message (optional)
                  </label>
                  <textarea
                    id="donation-message"
                    name="message"
                    rows="3"
                    placeholder="Share any note or dedication with your donation..."
                  />
                </div>

                <div className="donation-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit pledge
                  </button>
                </div>

                {status && <p className="donation-status">{status}</p>}
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </DonationContext.Provider>
  );
}