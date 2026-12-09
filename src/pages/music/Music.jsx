// Music.jsx
import React, { useEffect, useRef, useState } from "react";
import "./music.css";

/* ---------------------------------------------------------------
   PLACEHOLDER CONTENT: replace with your own.
   Add an audio file to each track (e.g. import clip from
   "../../assets/audio/track-one.mp3") and set `src: clip`.
   Until a track has a `src`, the player is visual only.
   --------------------------------------------------------------- */
const tracks = [
  { title: "Track One", detail: "Composer · Piece title, Op. 00", src: null },
  { title: "Track Two", detail: "Composer · Piece title, Op. 00", src: null },
  { title: "Track Three", detail: "Composer · Piece title, Op. 00", src: null },
];

const album = {
  label: "New album",
  title: "Album Title",
  blurb: "A line or two about the recording, or a short review quote.",
  cover: null, // import a cover image and put it here, e.g. cover: albumCover
};

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
    <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
  </svg>
);

const Music = () => {
  const audioRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const track = tracks[index];

  // Start or pause the audio whenever the state or track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track.src) return;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, index, track.src]);

  const togglePlay = () => {
    if (!track.src) return;
    setPlaying((p) => !p);
  };

  const selectTrack = (i) => {
    if (i === index) {
      togglePlay();
      return;
    }
    setIndex(i);
    setCurrent(0);
    setDuration(0);
    setPlaying(Boolean(tracks[i].src));
  };

  const handleEnded = () => {
    if (index < tracks.length - 1) {
      selectTrack(index + 1);
    } else {
      setPlaying(false);
      setCurrent(0);
    }
  };

  const handleSeek = (e) => {
    const value = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = value;
    setCurrent(value);
  };

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <section id="music" className="music">
      <h2 className="section-header music__header" data-aos="fade-down">
        Music
      </h2>

      <div className="music__inner" data-aos="fade-up">
        {/* ---------- Left: intro + album ---------- */}
        <div className="music__intro">
          <p className="music__eyebrow">02 — Listen</p>

          <h3 className="music__title">
            Three pieces for solo piano &mdash; the music I keep coming back to.
          </h3>

          <p className="music__body">
            Press play to hear a selection of recent recordings. Placeholder
            text: swap this for a short note about the music, lorum ipsum and so on
          </p>

          <div className="music__album">
            {album.cover ? (
              <img className="music__cover" src={album.cover} alt="" />
            ) : (
              <div className="music__cover music__cover--empty" aria-hidden="true" />
            )}

            <div className="music__album-text">
              <p className="music__label">{album.label}</p>
              <h4 className="music__album-title">{album.title}</h4>
              <p className="music__album-blurb">{album.blurb}</p>
            </div>
          </div>

          <a className="music__link" href="#music">
            All recordings <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* ---------- Right: player ---------- */}
        <div className="music__player">
          <div className="music__now">
            <button
              type="button"
              className="music__play"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>

            <div className="music__now-info">
              <p className="music__label">Listen</p>
              <p className="music__now-title">{track.title}</p>

              <div className="music__scrub">
                <span className="music__time">{formatTime(current)}</span>
                <input
                  className="music__range"
                  type="range"
                  min="0"
                  max={duration || 1}
                  step="0.1"
                  value={current}
                  onChange={handleSeek}
                  disabled={!duration}
                  aria-label="Seek"
                  style={{ "--progress": `${progress}%` }}
                />
                <span className="music__time">{formatTime(duration)}</span>
              </div>
            </div>
          </div>

          <ul className="music__tracks">
            {tracks.map((t, i) => (
              <li key={t.title}>
                <button
                  type="button"
                  className={`music__track${i === index ? " is-active" : ""}`}
                  onClick={() => selectTrack(i)}
                  aria-current={i === index ? "true" : undefined}
                >
                  <span className="music__track-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="music__track-text">
                    <span className="music__track-title">{t.title}</span>
                    <span className="music__track-detail">{t.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <audio
            ref={audioRef}
            src={track.src || undefined}
            preload="metadata"
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onEnded={handleEnded}
          />
        </div>
      </div>
    </section>
  );
};

export default Music;