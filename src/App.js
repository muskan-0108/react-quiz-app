import './App.css';
import React, { useState, useEffect } from "react";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import questionsData from "./data/questions.json";

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
  fetch("https://opentdb.com/api.php?amount=5&type=multiple")
    .then(res => res.json())
    .then(data => {
      // Convert API data to our format
      const formatted = data.results.map((q, index) => ({
        id: index + 1,
        question: q.question,
        options: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5),
        answer: q.correct_answer
      }));
      setQuestions(formatted);
    })
    .catch(err => console.error("Failed to load questions:", err));
}, []);


  return (
    <div className="App">
      {showResults ? (
        <ResultPage score={score} total={questions.length} />
      ) : (
        <QuizPage
          question={questions[currentQuestionIndex]}
          currentIndex={currentQuestionIndex}
          total={questions.length}
          setScore={setScore}
          setCurrentQuestionIndex={setCurrentQuestionIndex}
          setShowResults={setShowResults}
        />
      )}
    </div>
  );
}

export default App;
