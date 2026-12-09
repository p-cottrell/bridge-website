// Home.jsx
import React, { useEffect } from "react";
import Hero from "../../components/hero/Hero";

import Music from "../music/Music";
import Footer from "../../components/footer/Footer";
import { About } from "../about/About";
import { Concerts } from "../concerts/Concerts";
import { Contact } from "../contact/Contact";
import AOS from "aos";

import "./home.css";
import "aos/dist/aos.css";

export const Home = () => {
  // Initialise AOS once on mount, not on every render
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <main className="home">
      <Hero />
      <About />
      <Music />
      <Concerts />
      <Contact />
      <Footer />
    </main>
  );
};