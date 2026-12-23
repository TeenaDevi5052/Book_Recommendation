import { useState } from "react";
import { genres, moods } from "../data/Books.jsx";
import styles from "./Quiz.module.css";

export default function Quiz({ onFinish }) {
  const [step, setStep] = useState(0);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [mood, setMood] = useState("");

  const isGenreStep = step === 0;
  const options = isGenreStep ? genres : moods;
  const canContinue = isGenreStep ? selectedGenres.length > 0 : mood !== "";

  const toggleGenre = (genre) => {
    setSelectedGenres((prev) => {
      if (prev.includes(genre)) return prev.filter((g) => g !== genre);
      if (prev.length >= 2) return prev; // limit to 2 genres
      return [...prev, genre];
    });
  };

  const handleOptionClick = (option) => {
    if (isGenreStep) toggleGenre(option);
    else setMood(option);
  };

  const handleNext = () => {
    if (isGenreStep) setStep(1);
    else onFinish({ genres: selectedGenres, mood });
  };

  return (
    <section className={styles.card}>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${((step + 1) / 2) * 100}%` }} />
      </div>

      <p className={styles.stepLabel}>Question {step + 1} of 2</p>
      <h2 className={styles.question}>
        {isGenreStep ? "Which genres do you love?" : "What mood are you in?"}
      </h2>
      <p className={styles.hint}>
        {isGenreStep ? "Pick up to two." : "Choose the one that fits best."}
      </p>

      <div className={styles.options}>
        {options.map((option) => {
          const isActive = isGenreStep
            ? selectedGenres.includes(option)
            : mood === option;

          return (
            <button
              key={option}
              className={`${styles.option} ${isActive ? styles.active : ""}`}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className={styles.nav}>
        {step > 0 ? (
          <button className={styles.back} onClick={() => setStep(step - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        <button className={styles.next} disabled={!canContinue} onClick={handleNext}>
          {isGenreStep ? "Next" : "Show my books"}
        </button>
      </div>
    </section>
  );
}
