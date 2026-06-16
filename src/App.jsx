import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import { ThemeProvider } from "./components/ThemeContext";
import DonationModalProvider from "./components/DonationModal";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <DonationModalProvider>
          <div className="app-shell">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Footer />
          </div>
        </DonationModalProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}