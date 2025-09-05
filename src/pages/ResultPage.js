import React from "react";

function ResultPage({ score, total }) {
  const handleRestart = () => {
    window.location.reload(); // Simple way to restart quiz
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h2>Quiz Completed!</h2>
      <h3>Your Score: {score} / {total}</h3>
      <button
        onClick={handleRestart}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default ResultPage;
