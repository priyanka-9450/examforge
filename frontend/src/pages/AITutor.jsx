import "./MockTest.css";
import { useState } from "react";
import { Bot, Sparkles, Send } from "lucide-react";

export default function AITutor() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;
  const suggestions = [
    "What is DBMS?",
    "Explain JWT Authentication",
    "What is React?",
    "Difference between HTTP and HTTPS",
  ];

  const askAI = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
     const res = await fetch(`${API_URL}/ai/chat`,  {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      if (data.success) {
        setAnswer(data.answer);
      } else {
        setAnswer("No answer received.");
      }
    } catch (err) {
      setAnswer("Server connection failed.");
    }

    setLoading(false);
  };

  return (
    <div className="page-content">
      <h1
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <Bot size={30} />
        AI Tutor
      </h1>

      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Your 24/7 study companion for govt exams.
      </p>

      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          padding: "20px",
        }}
      >
        <h2
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Sparkles size={22} />
          Ask me anything
        </h2>

        <p style={{ color: "#6b7280", marginBottom: "20px" }}>
          Concepts, doubts, quick revisions or practice.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          {suggestions.map((item, index) => (
            <button
              key={index}
              onClick={() => setQuestion(item)}
              style={{
                padding: "12px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                background: "#fff",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask your question..."
            style={{
              flex: 1,
              padding: "14px",
              border: "1px solid #d1d5db",
              borderRadius: "10px",
              outline: "none",
            }}
          />

          <button
            onClick={askAI}
            style={{
              width: "55px",
              border: "none",
              borderRadius: "10px",
              background: "#2563EB",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            <Send size={20} />
          </button>
        </div>

        {loading && (
          <p style={{ marginTop: "15px" }}>
            🤖 Thinking...
          </p>
        )}

        {answer && (
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              borderRadius: "10px",
              background: "#F8FAFC",
              border: "1px solid #E5E7EB",
            }}
          >
            <h3>🤖 AI Answer</h3>
            <p>{answer}</p>
          </div>
        )}
      </div>
      </div>
  );
}
    