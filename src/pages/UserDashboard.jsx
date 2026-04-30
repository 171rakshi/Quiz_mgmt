import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [tests, setTests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await API.get("/tests");
        setTests(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchTests();
  }, []);

  return (
    <div className="bg-light min-vh-100">

      <Navbar />

      <div className="container mt-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold">Available Tests</h3>
        </div>

        {/* Test Cards */}
        <div className="row g-4">

          {tests.map((test) => (
            <div key={test._id} className="col-md-4">

              <div
                className="card test-card shadow p-3"
              >
                <h5 className="fw-bold">{test.title}</h5>

                <p className="mb-1">
                  ⏱ Duration: {test.duration} mins
                </p>

                <p>
                  📄 Questions: {test.questionCount}
                </p>

                {test.attempted ? (
                  <button
                    className="btn btn-info"
                    onClick={() => navigate(`/result/${test.attemptId}`)} // ✅ correct
                  >
                    View Result
                  </button>
                ) : (
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/test/${test._id}`)}
                  >
                    Start Test
                  </button>
                )}
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}