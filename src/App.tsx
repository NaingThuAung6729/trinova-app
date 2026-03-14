import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

function AboutPage() {
  return <div>About Page</div>;
}

function ServicesPage() {
  return <div>Services Page</div>;
}

function PortfolioPage() {
  return <div>Portfolio Page</div>;
}

function ContactPage() {
  return <div>Contact Page</div>;
}

function HomePage() {
  return <div>Home Page</div>;
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  );
}
