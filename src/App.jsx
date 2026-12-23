import { useState } from "react";
import Landing from "./components/Landing.jsx";
import Quiz from "./components/Quiz.jsx";
import Results from "./components/Results.jsx";
import styles from "./App.module.css";

export default function App() {
  // Which screen is showing: "landing", "quiz", or "results"
  const [screen, setScreen] = useState("landing");
  const [answers, setAnswers] = useState({ genres: [], mood: "" });

  const handleQuizFinish = (result) => {
    setAnswers(result);
    setScreen("results");
  };

  return (
    <main className={styles.app}>
      {screen === "landing" && <Landing onStart={() => setScreen("quiz")} />}
      {screen === "quiz" && <Quiz onFinish={handleQuizFinish} />}
      {screen === "results" && (
        <Results answers={answers} onRestart={() => setScreen("quiz")} />
      )}
    </main>
  );
}