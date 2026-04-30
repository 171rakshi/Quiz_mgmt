import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4 py-2 w-100 shadow">

      {/* Left */}
      <span
        className="navbar-brand fs-4 fw-bold"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/tests")}  // ✅ Navigate to tests
      >
        Quiz App
      </span>

      {/* Right */}
      <div className="d-flex align-items-center gap-3 text-white">
        <span>
          {user?.name} ({user?.role})
        </span>

        <button
          className="btn btn-outline-light btn-sm"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

    </nav>
  );
}