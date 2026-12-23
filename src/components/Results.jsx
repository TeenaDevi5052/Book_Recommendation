import { books } from "../data/Books.jsx";
import styles from "./Results.module.css";

export default function Results({ answers, onRestart }) {
  const { genres, mood } = answers;

  // Genre match = 3 points, mood match = 2 points.
  // Keep books with at least one match, highest score first, show the top 6.
  const matches = books
    .map((book) => ({
      ...book,
      score: (genres.includes(book.genre) ? 3 : 0) + (book.mood === mood ? 2 : 0),
    }))
    .filter((book) => book.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.heading}>Your books are ready! 🎉</h2>
      <p className={styles.summary}>
        Picked for your love of {genres.join(" & ")} and a {mood.toLowerCase()} mood.
      </p>

      <div className={styles.grid}>
        {matches.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <button className={styles.restart} onClick={onRestart}>
        Try again
      </button>
    </section>
  );
}

function BookCard({ book }) {
  return (
    <article className={styles.card}>
      <span className={styles.genre}>{book.genre}</span>
      <h3 className={styles.title}>{book.title}</h3>
      <p className={styles.author}>by {book.author}</p>
      <p className={styles.blurb}>{book.blurb}</p>
      <p className={styles.match}>Match: {Math.round((book.score / 5) * 100)}%</p>
    </article>
  );
}
