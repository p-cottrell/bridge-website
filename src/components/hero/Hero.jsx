import { Parallax } from "react-parallax";
import "./hero.css";

// Save your new photo over this file (or change the path).
import piano from "../../assets/piano.jpg";

const Hero = () => (
  <Parallax
    className="hero"
    bgImage={piano}
    bgImageAlt="Bridgette Hutchinson playing piano"
    strength={300}
    bgImageStyle={{
      objectFit: "cover",
      objectPosition: "center center",
    }}
  >
    <div className="hero-content">
      <h1 className="hero-title">Bridgette Hutchinson</h1>

      <div className="hero-intro">
        <p className="hero-tagline">Music that meets you in the room.</p>
        <p className="hero-description">
          Perth-based pianist and repetiteur, performing as a soloist, chamber
          and orchestral musician.
        </p>
      </div>
    </div>
  </Parallax>
);

export default Hero;