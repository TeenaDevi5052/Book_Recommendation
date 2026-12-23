import styles from "./Landing.module.css";

// A tiny 12x10 pixel-art book. D = dark brown, O = orange, W = cream, . = empty
const BOOK_SPRITE = [
  "DDDDDDDDDDDD",
  "DOOOOOOOOOOD",
  "DOWWWWWWWWOD",
  "DOWOOOOOOWOD",
  "DOWWWWWWWWOD",
  "DOOOOOOOOOOD",
  "DOWWWWWWWWOD",
  "DOWOOOOOOWOD",
  "DOWWWWWWWWOD",
  "DDDDDDDDDDDD",
];

const PIXEL_COLORS = { D: "#5a2d00", O: "#ff7a1a", W: "#fff3e0" };

// Twinkling background stars at fixed positions
const STARS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 4) * 0.4}s`,
}));

export default function Landing({ onStart }) {
  const pixels = BOOK_SPRITE.flatMap((row) => row.split(""));

  return (
    <section className={styles.landing}>
      {STARS.map((star, i) => (
        <span
          key={i}
          className={styles.star}
          style={{ left: star.left, top: star.top, animationDelay: star.delay }}
        />
      ))}

      <div className={styles.sprite}>
        {pixels.map((cell, i) => (
          <span
            key={i}
            className={styles.pixel}
            style={{ background: PIXEL_COLORS[cell] || "transparent" }}
          />
        ))}
      </div>

      <h1 className={styles.title}>BOOK QUEST</h1>
      <p className={styles.tagline}>Answer 2 quick questions and we'll find your next favorite book!</p>

      <button className={styles.button} onClick={onStart}>
        GET STARTED ▶
      </button>
    </section>
  );
}