// Contact.jsx
import React, { useState } from "react";
import { Parallax } from "react-parallax";
import "./contact.css";

// Swap for your own photo (a dark, moody shot works best).
import contactBg from "../../assets/piano.jpg";

// Create a free form at https://formspree.io and paste its endpoint here.
// Messages are emailed to you; no backend needed.
const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";

const emptyForm = { name: "", email: "", message: "" };

export const Contact = () => {
  const [values, setValues] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Request failed");

      setValues(emptyForm);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <Parallax
        className="contact__parallax"
        bgImage={contactBg}
        bgImageAlt=""
        strength={200}
        bgImageStyle={{
          objectFit: "cover",
          objectPosition: "center center",
        }}
      >
        <div className="contact__content">
          <h2 className="contact__title" data-aos="fade-down">
            Contact
          </h2>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
            data-aos="fade-up"
          >
            <div className="contact__field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your Name"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="info@example.com"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Text..."
                value={values.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="contact__submit"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>

            <p
              className={`contact__status contact__status--${status}`}
              role="status"
              aria-live="polite"
            >
              {status === "sent" && "Thank you, your message has been sent."}
              {status === "error" &&
                "Something went wrong. Please try again in a moment."}
            </p>
          </form>
        </div>

        <div className="contact__rule" aria-hidden="true" />
      </Parallax>
    </section>
  );
};