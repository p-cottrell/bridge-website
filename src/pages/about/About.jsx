// About.jsx
import React from "react";
import bridge from "../../assets/bridge-portrait.webp";
import "./about.css";

// Edit these to whatever you want to highlight.
const stats = [
  { value: "2025", label: "Graduated, first class honours" },
  { value: "5", label: "Companies & ensembles" },
  { value: "2026", label: "AYO National Music Camp" },
  { value: "1", label: "Organ scholarship" },
];

export const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="section-header about__header" data-aos="fade-down">
        About
      </h2>

      <div className="about__inner" data-aos="fade-up">
        <section className="about__hero">
          <div className="about__text">
            <p className="about__eyebrow">01 — Hello</p>

            <h3 className="about__title">
              I&rsquo;m a Perth-based pianist and repetiteur
            </h3>

            <p className="about__body">
              Bridget graduated with first class honours in classical piano
              performance in 2025 from the UWA Conservatorium of Music under
              Graeme Gilling. A lover of all things classical music, Bridget
              involves herself in multiple pursuits, including performing as a
              soloist, chamber, and orchestral musician in concerts with
              organisations including WA Opera, Freeze Frame Opera, Mirabilis
              Collective, Perth Fringe, and a2. Orchestra. This year, she is
              additionally the recipient of an organ scholarship with
              Christchurch Claremont.
            </p>

            <p className="about__body">
              One of Bridget&rsquo;s great interests is bridging the gap between
              audience and musician, which inspired her to be a part of the
              Australian Youth Orchestra&rsquo;s Media and Communication
              program at the 2026 National Music Camp. She is a firm believer
              that providing audiences with knowledge of the music they engage
              with enhances their experiences and connections to the art-form,
              which she endeavours to provide through presenting pre-concert
              talks, interviews, socials, writing program notes and articles.
            </p>
          </div>

          <img
            className="about__portrait"
            src={bridge}
            alt="Portrait of Bridget"
          />
        </section>

        <ul className="about__stats">
          {stats.map(({ value, label }) => (
            <li key={label} className="about__stat">
              <span className="about__stat-value">{value}</span>
              <span className="about__stat-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};