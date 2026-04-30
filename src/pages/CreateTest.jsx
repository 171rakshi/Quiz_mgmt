import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast } from "react-hot-toast";

export default function CreateTest() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ]);

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = Number(value);
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], correctAnswer: 0 }
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tests", { title, duration, questions });

      toast.success("Test created successfully");

      setTitle("");
      setDuration("");
      setQuestions([
        { question: "", options: ["", "", "", ""], correctAnswer: 0 }
      ]);

      navigate("/admin"); 

    } catch (err) {
      toast.error(err.response?.data?.msg || "Error creating test");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "800px" }}>

    
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Create Test</h3>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin")} // 🔥 change if your route is different
        >
          ← Back
        </button>
      </div>

      <form onSubmit={handleSubmit}>

        
        <div className="mb-3">
          <label className="fw-semibold">Test Title</label>
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter test title"
            required
          />
        </div>

      
        <div className="mb-3">
          <label className="fw-semibold">Duration (minutes)</label>
          <input
            type="number"
            className="form-control"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="e.g. 30"
            required
          />
        </div>

   
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="card p-3 mb-3 shadow-sm">

            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="fw-semibold">Question {qIndex + 1}</label>

           
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => removeQuestion(qIndex)}
              >
                Remove
              </button>
            </div>

          
            <input
              className="form-control mb-2"
              value={q.question}
              placeholder="Enter question"
              onChange={(e) =>
                handleQuestionChange(qIndex, e.target.value)
              }
              required
            />

           
            {q.options.map((opt, optIndex) => (
              <input
                key={optIndex}
                className="form-control mb-2"
                placeholder={`Option ${optIndex + 1}`}
                value={opt}
                onChange={(e) =>
                  handleOptionChange(qIndex, optIndex, e.target.value)
                }
                required
              />
            ))}

            <select
              className="form-select mt-2"
              value={q.correctAnswer}
              onChange={(e) =>
                handleCorrectAnswer(qIndex, e.target.value)
              }
            >
              {q.options.map((_, idx) => (
                <option key={idx} value={idx}>
                  Correct: Option {idx + 1}
                </option>
              ))}
            </select>

          </div>
        ))}

      
        <button
          type="button"
          className="btn btn-outline-primary mb-3 w-100"
          onClick={addQuestion}
        >
          + Add Question
        </button>

        
        <button className="btn btn-success w-100">
          Create Test
        </button>

      </form>
    </div>
  );
}