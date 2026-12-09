
import React from "react";
import "./footer.css";

import {
  FaInstagram,
  FaSpotify,
  FaFacebook,
  FaBandcamp,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      {/* Footer Introduction */}
      <div className="footer-content">

        <h2 className="footer-heading">
          Stay In The Loop
        </h2>

        <p className="footer-description">
          New songs, live moments, and everything happening next.
          Follow Bridgette's journey and find the music wherever you are.
        </p>

        {/* Social Media */}
        <div className="footer-social">

          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>

          <a href="#" aria-label="Spotify">
            <FaSpotify />
          </a>

          <a href="#" aria-label="Facebook">
            <FaFacebook />
          </a>

          <a href="#" aria-label="Bandcamp">
            <FaBandcamp />
          </a>

        </div>

      </div>

      {/* Large Artist Name */}
      <div className="footer-artist">
        <h1>Bridgette Hutchinson</h1>
      </div>

      {/* Copyright */}
      <div className="footer-copy">
        © {year} Bridgette Hutchinson. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
