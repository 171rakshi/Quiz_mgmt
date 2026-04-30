import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function AllTests() {
  const [tests, setTests] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await API.get("/tests");
        setTests(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTests();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this test?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/tests/${id}`);
      setTests(tests.filter(test => test._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>All Tests</h2>
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin")} 
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="row mt-3">
        {tests.map((test) => (
          <div key={test._id} className="col-md-4 mb-3">
            <div className="card p-3 shadow-sm h-100">

              <h5>{test.title}</h5>

              <p>⏱ Duration: {test.duration} mins</p>
              <p>📄 Questions: {test.questionCount}</p>

              <div className="d-flex gap-2 mt-2">

                <button
                  className="btn btn-info btn-sm"
                  onClick={() => navigate(`/admin/test/${test._id}`)}
                >
                  View
                </button>

                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => navigate(`/admin/edit/${test._id}`)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(test._id)}
                >
                  Delete
                </button>

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}