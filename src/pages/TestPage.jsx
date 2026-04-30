import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast } from "react-hot-toast";

export default function TestPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(new Date());
  const [submitted, setSubmitted] = useState(false);

 
  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await API.get(`/tests/${id}`);

        setTest(res.data);
        setTimeLeft(res.data.duration * 60); // minutes → seconds
        setStartedAt(new Date());
      } catch (err) {
        console.log("FETCH ERROR:", err.response);
        toast.error("Failed to load test");
        navigate("/tests");
      }
    };

    fetchTest();
  }, [id, navigate]);


  const handleSelect = (qIndex, optionIndex) => {
    setAnswers(prev => {
      const updated = [...prev];
      const existing = updated.find(a => a.questionIndex === qIndex);

      if (existing) {
        existing.selectedOption = optionIndex;
      } else {
        updated.push({ questionIndex: qIndex, selectedOption: optionIndex });
      }

      return updated;
    });
  };


  const handleSubmit = useCallback(async () => {
    if (submitted) return;

   
    if (answers.length === 0) {
      toast.error("Please answer at least one question");
      return;
    }

    setSubmitted(true);

    try {
      console.log("Submitting:", {
        testId: id,
        answers,
        startedAt
      });

      const res = await API.post("/attempts/submit", {
        testId: id,
        answers,
        startedAt
      });

      toast.success("Test submitted");

      navigate(`/result/${res.data.attemptId}`);

    } catch (err) {
      console.log("SUBMIT ERROR:", err.response);

      const msg = err.response?.data?.msg;

      if (msg === "Already attempted") {
        navigate("/result");
      } else {
        toast.error(msg || "Submit failed");
        setSubmitted(false);
      }
    }
  }, [answers, id, startedAt, submitted, navigate]);


  useEffect(() => {
    if (!test || submitted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          toast.error("Time up! Auto submitting...");
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [test, submitted, handleSubmit]);


  if (!test) {
    return <p className="text-center mt-5">Loading...</p>;
  }

  return (
    <div className="container mt-4">

      
      <div className="d-flex justify-content-between mb-4">
        <h3>{test.title}</h3>
        <h5 className="text-danger">
          ⏱ {Math.floor(timeLeft / 60)}:
          {timeLeft % 60 < 10 ? "0" : ""}
          {timeLeft % 60}
        </h5>
      </div>

     
      {test.questions.map((q, i) => (
        <div key={i} className="card p-3 mb-3 shadow-sm">
          <p><strong>Q{i + 1}:</strong> {q.question}</p>

          {q.options.map((opt, idx) => (
            <div key={idx} className="form-check">
              <input
                type="radio"
                className="form-check-input"
                name={`q${i}`}
                checked={
                  answers.find(a => a.questionIndex === i)?.selectedOption === idx
                }
                onChange={() => handleSelect(i, idx)}
              />
              <label className="form-check-label">{opt}</label>
            </div>
          ))}
        </div>
      ))}

      {/* Submit */}
      <div className="text-center">
        <button
          className="btn btn-success px-4"
          onClick={handleSubmit}
          disabled={submitted}
        >
          {submitted ? "Submitting..." : "Submit Test"}
        </button>
      </div>

    </div>
  );
}