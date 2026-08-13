import React, { useState } from "react";
import "./MockTest.css";

export default function 
MockTest({ user, navigate }) {
  const [category, setCategory] = useState("All exams");

  const tests = [
    {
      title: "UPSC GS Prelims Mini Mock",
      exam: "SSC",
      description: "General Studies focused mini prelims mock.",
      questions: 14,
      duration: "30 min",
      type: "Full Mock",
    },
    {
      title: "Reasoning Sprint",
      exam: "SSC",
      description: "Fast-paced reasoning practice set.",
      questions: 8,
      duration: "15 min",
      type: "Subject",
    },
    {
      title: "Quantitative Aptitude Practice",
      exam: "SSC",
      description: "Subject-wise drill on quant fundamentals.",
      questions: 10,
      duration: "20 min",
      type: "Subject",
    },
    {
      title: "SSC CGL Full Mock 1",
      exam: "SSC",
      description: "Comprehensive full-length mock covering all sections.",
      questions: 32,
      duration: "60 min",
      type: "Full Mock",
    },
  ];

  const categories = [
    "All exams",
    "Banking",
    "Railway",
    "SSC",
    "State Police",
    "UPPCS",
    "UPSC",
    "West Bengal Police",
  ];

  return (
    <div className="mock-page">

      <h1>Mock Tests</h1>

      <p className="mock-subtitle">
        Pick a test and start practicing.
      </p>

      <input
        className="search-box"
        placeholder="Search tests..."
      />

      <div className="category-row">
{categories.map((item) => (
  <button
    key={item}
    className={
      category === item
        ? "category-btn active"
        : "category-btn"
    }
    onClick={() => setCategory(item)}
  >
    {item}
  </button>
))}
</div>

<div className="test-grid">
  {tests.map((test, index) => (
    <div className="test-card" key={index}>

      <div className="test-header">
        <h3>{test.title}</h3>
        <span>{test.type}</span>
      </div>

      <small>{test.exam}</small>

      <p>{test.description}</p>

      <div className="test-info">
        <span>📝 {test.questions} Q</span>
        <span>🕒 {test.duration}</span>
      </div>
      <button
  className="start-btn"
  onClick={() => navigate("quiz")}
>
  Start Test
</button>

</div>
))}
</div>
      </div>
      
  );
}