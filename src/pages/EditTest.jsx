import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function EditTest() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [test, setTest] = useState(null);

  useEffect(() => {
    const fetchTest = async () => {
      const res = await API.get(`/tests/admin/${id}`);
      setTest(res.data);
    };
    fetchTest();
  }, [id]);

  const handleChange = (field, value) => {
    setTest({ ...test, [field]: value });
  };

  const handleQuestionChange = (qIndex, field, value) => {
    const updated = [...test.questions];
    updated[qIndex][field] = value;
    setTest({ ...test, questions: updated });
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...test.questions];
    updated[qIndex].options[optIndex] = value;
    setTest({ ...test, questions: updated });
  };

  const handleSubmit = async () => {
    try {
      await API.put(`/tests/${id}`, test);
      alert("Test updated successfully");
      navigate("/tests");
    } catch (err) {
      console.error(err);
    }
  };

  if (!test) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-4">

      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Edit Test</h2>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/tests")}
        >
          ← Back
        </button>
      </div>

     
      <input
        className="form-control mb-3"
        value={test.title}
        onChange={(e) => handleChange("title", e.target.value)}
      />

   
      <input
        type="number"
        className="form-control mb-3"
        value={test.duration}
        onChange={(e) => handleChange("duration", e.target.value)}
      />

    
      {test.questions.map((q, i) => (
        <div key={i} className="card p-3 mb-3">

          <input
            className="form-control mb-2"
            value={q.question}
            onChange={(e) =>
              handleQuestionChange(i, "question", e.target.value)
            }
          />

          {q.options.map((opt, j) => (
            <input
              key={j}
              className="form-control mb-1"
              value={opt}
              onChange={(e) =>
                handleOptionChange(i, j, e.target.value)
              }
            />
          ))}

          <select
            className="form-select mt-2"
            value={q.correctAnswer}
            onChange={(e) =>
              handleQuestionChange(i, "correctAnswer", Number(e.target.value))
            }
          >
            {q.options.map((_, idx) => (
              <option key={idx} value={idx}>
                Option {idx + 1}
              </option>
            ))}
          </select>

        </div>
      ))}

      <button className="btn btn-success" onClick={handleSubmit}>
        Save Changes
      </button>
    </div>
  );
}