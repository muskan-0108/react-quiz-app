import React, { useState, useEffect } from "react";

function QuizPage({
  question,
  currentIndex,
  total,
  setScore,
  setCurrentQuestionIndex,
  setShowResults,
}) {
  const [selectedOption, setSelectedOption] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);

  // Timer logic
  useEffect(() => {
    setTimeLeft(30); // Reset timer on new question
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleNext(); // Auto-move to next question
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [question]);


  if (!question) return <div>Loading...</div>; // If questions not loaded yet

  
  const handleNext = () => {
    if (!selectedOption) return alert("Please select an option!");

    // Update score
    if (selectedOption === question.answer) {
      setScore(prev => prev + 1);
    }

    // Move to next question or show results
    if (currentIndex + 1 < total) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(""); // Reset selection
    } else {
      setShowResults(true);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h2>Question {currentIndex + 1} of {total}</h2>
      <h3>{question.question}</h3>

      {/* Timer */}
      <p>Time Left: {timeLeft}s</p>

      {/* Progress bar */}
      <div style={{ background: "#e0e0e0", borderRadius: "5px", height: "10px", margin: "20px 0" }}>
        <div
          style={{
            width: `${((currentIndex + 1) / total) * 100}%`,
            height: "100%",
            backgroundColor: "#2196F3",
            borderRadius: "5px",
            transition: "width 0.3s",
          }}
        ></div>
      </div>

      {/* Options */}
      <div style={{ marginTop: "20px" }}>
        {question.options.map(option => (
          <button
            key={option}
            onClick={() => setSelectedOption(option)}
            style={{
              display: "block",
              margin: "10px auto",
              padding: "10px 20px",
              backgroundColor: selectedOption === option ? "#4CAF50" : "#f0f0f0",
              color: selectedOption === option ? "#fff" : "#000",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Next / Finish button */}
      <button
        onClick={handleNext}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#2196F3",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {currentIndex + 1 === total ? "Finish" : "Next"}
      </button>
    </div>
  );
}

export default QuizPage;
