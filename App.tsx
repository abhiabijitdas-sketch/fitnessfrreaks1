import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Programs } from "./components/Programs";
import { Trainers } from "./components/Trainers";
import { Pricing } from "./components/Pricing";
import { Location } from "./components/Location";
import { Footer } from "./components/Footer";

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar scrollY={scrollY} />
      <Hero />
      <Programs />
      <Trainers />
      <Pricing />
      <Location />
      <Footer />
    </div>
  );
}

export default App;