
import React, { useState } from "react";
import { Squash as Hamburger } from "hamburger-react";
import "./header.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", id: "top" },
    { label: "About", id: "about" },
    { label: "Music", id: "music" },
    { label: "Concerts", id: "concerts" },
    { label: "Contact", id: "contact" },
  ];

  const handleScroll = (id) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }

    setIsOpen(false);
  };

  return (
    <header className={`header ${isOpen ? "open" : ""}`}>

      {/* Desktop Navigation */}
      <nav className="menu desktop">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id}>
              <button onClick={() => handleScroll(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Hamburger */}
      <div className="hamburger-wrap">
        <Hamburger
          toggled={isOpen}
          toggle={setIsOpen}
          size={22}
          color="#ffffff"
        />
      </div>

      {/* Mobile Navigation */}
      <nav className={`menu-overlay ${isOpen ? "show" : ""}`}>
        <ul>
          {menuItems.map((item) => (
            <li key={item.id}>
              <button onClick={() => handleScroll(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

    </header>
  );
}