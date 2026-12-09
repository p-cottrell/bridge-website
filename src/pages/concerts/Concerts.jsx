// Concerts.jsx
import React from "react";
import "./concerts.css";

/* ---------------------------------------------------------------
   PLACEHOLDER CONTENT: replace with your own concerts.
   - date: "YYYY-MM-DD" (the weekday is worked out for you)
   - time: 24-hour "HH:MM"
   - type: shown as a pill (Recital, Chamber, Orchestra, Festival...)
   - soldOut: true shows the SOLD OUT pill
   - href: ticket or venue page
   --------------------------------------------------------------- */
const concerts = [
  {
    date: "2027-02-13",
    time: "19:30",
    title: "Solo recital: programme to be announced",
    venue: "Venue name",
    city: "Perth",
    type: "Recital",
    href: "#concerts",
  },
  {
    date: "2027-03-20",
    time: "19:30",
    title: "Chamber evening with guest artists",
    venue: "Venue name",
    city: "Perth",
    type: "Chamber",
    href: "#concerts",
  },
  {
    date: "2027-05-15",
    time: "19:30",
    title: "Piano concerto with the orchestra",
    venue: "Concert hall name",
    city: "Perth",
    type: "Orchestra",
    href: "#concerts",
  },
  {
    date: "2027-06-27",
    time: "16:00",
    title: "Afternoon chamber concert",
    venue: "Venue name",
    city: "Perth",
    type: "Chamber",
    soldOut: true,
    href: "#concerts",
  },
  {
    date: "2027-10-16",
    time: "20:00",
    title: "Festival: late-night music",
    venue: "Venue name",
    city: "Perth",
    type: "Festival",
    href: "#concerts",
  },
  {
    date: "2027-11-13",
    time: "11:00",
    title: "Festival: morning coffee concert",
    venue: "Venue name",
    city: "Perth",
    type: "Festival",
    href: "#concerts",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const parseDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return {
    day: d,
    month: MONTHS[date.getMonth()],
    year: date.getFullYear(),
    weekday: DAYS[date.getDay()],
  };
};

export const Concerts = () => {
  return (
    <section id="concerts" className="concerts">
      <h2 className="section-header concerts__header" data-aos="fade-down">
        Concerts
      </h2>

      <div className="concerts__inner" data-aos="fade-up">
        <p className="concerts__eyebrow">03 — Concerts</p>
        <h3 className="concerts__title">Next on stage</h3>

        <div className="concerts__intro">
          <p className="concerts__body">
            Recitals, chamber music and concertos this season. Tickets go on
            sale through each venue.
          </p>

          <a className="concerts__all" href="#concerts">
            All concerts <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <ul className="concerts__list">
          {concerts.map((c) => {
            const { day, month, year, weekday } = parseDate(c.date);

            return (
              <li key={`${c.date}-${c.title}`}>
                <a className="concerts__row" href={c.href}>
                  <span className="concerts__date">
                    <span className="concerts__day">{day}</span>
                    <span className="concerts__date-meta">
                      <span className="concerts__month">
                        {month} {year}
                      </span>
                      <span className="concerts__time">
                        {weekday} &middot; {c.time}
                      </span>
                    </span>
                  </span>

                  <span className="concerts__info">
                    <span className="concerts__name">{c.title}</span>
                    <span className="concerts__place">
                      {c.venue}
                      <span className="concerts__dot" aria-hidden="true">
                        &middot;
                      </span>
                      {c.city}
                    </span>
                  </span>

                  <span className="concerts__tags">
                    <span className="concerts__pill">{c.type}</span>
                    {c.soldOut && (
                      <span className="concerts__pill concerts__pill--sold">
                        Sold out
                      </span>
                    )}
                  </span>

                  <span className="concerts__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};