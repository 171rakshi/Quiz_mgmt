import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function ResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await API.get(`/attempts/${id}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchResult();
  }, [id]);

  if (!data) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div style={{ maxWidth: "700px", width: "80%" }}>

       
        <div className="card shadow-lg p-4 text-center mb-4 border-0">
          <h2 className="mb-3 fw-bold">📊 Test Result</h2>

          {/* Score */}
          <div className="mb-3">
            <h3 className="text-primary fw-bold">{data.correctAnswers}</h3>
            <small className="text-muted">Correct Answers</small>
          </div>

       
          <div className="d-flex justify-content-around mb-3">
            <div>
              <h5 className="text-danger fw-bold">{data.wrongAnswers}</h5>
              <small>Wrong</small>
            </div>

            {data.unattempted !== undefined && (
              <div>
                <h5 className="text-warning fw-bold">{data.unattempted}</h5>
                <small>Unattempted</small>
              </div>
            )}
          </div>

          
          <div className="mb-2">
            <div className="progress" style={{ height: "10px" }}>
              <div
                className="progress-bar bg-success"
                role="progressbar"
                style={{ width: `${data.percentage}%` }}
              ></div>
            </div>
            <p className="mt-2 fw-semibold text-success">
              {data.percentage.toFixed(2)}%
            </p>
          </div>
        </div>

      
        <div>
          <h4 className="mb-3 fw-semibold">Review Wrong Answers</h4>

          {data.wrongAnswersList?.length === 0 ? (
            <div className="alert alert-success text-center">
              🎉 Perfect! All answers are correct
            </div>
          ) : (
            data.wrongAnswersList.map((item, index) => (
              <div
                key={index}
                className="card mb-3 shadow-sm border-0"
                style={{ borderLeft: "5px solid #dc3545" }}
              >
                <div className="card-body">
                  <p className="fw-semibold mb-2">
                    Q{index + 1}: {item.question}
                  </p>

                
                  <div className="mb-2 px-3 py-2 rounded bg-danger-subtle text-danger fw-medium">
                    ❌ Your Answer: {item.userAnswer || "Not Attempted"}
                  </div>

                
                  <div className="px-3 py-2 rounded bg-success-subtle text-success fw-medium">
                    ✅ Correct Answer: {item.correctAnswer}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        
        <div className="text-center mt-4">
          <button
            className="btn btn-primary px-4 py-2 fw-semibold shadow-sm"
            onClick={() => navigate("/user")}
          >
            ⬅ Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}