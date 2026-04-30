import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function AdminTestView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await API.get(`/tests/admin/${id}`);
        setTest(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTest();
  }, [id]);

  if (!test) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{test.title}</h2>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/tests")}
        >
          Back
        </button>
      </div>

      {/* Duration */}
      <p className="mb-3">⏱ Duration: {test.duration} mins</p>

      {/* Questions */}
      {test.questions.map((q, i) => (
        <div key={i} className="card p-3 mb-3 shadow-sm">
          <p>
            <strong>Q{i + 1}:</strong> {q.question}
          </p>

          {q.options.map((opt, idx) => (
            <div
              key={idx}
              className={`p-2 rounded mb-1 ${
                idx === q.correctAnswer
                  ? "bg-success text-white"
                  : "bg-light"
              }`}
            >
              {opt} {idx === q.correctAnswer && "✔"}
            </div>
          ))}
        </div>
      ))}

    </div>
  );
}