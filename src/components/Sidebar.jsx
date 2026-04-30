import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const linkStyle = (path) =>
    `d-block p-2 rounded mb-2 text-decoration-none ${
      location.pathname === path
        ? "bg-primary text-white"
        : "text-light sidebar-link"
    }`;

  return (
    <div
      className="bg-dark text-white p-3 shadow"
      style={{ width: "220px", minHeight: "100vh" }}
    >
      <h5 className="mb-4 fw-bold">Admin Panel</h5>

      <Link to="/admin" className={linkStyle("/admin")}>
        📊 Dashboard
      </Link>

      <Link to="/create-test" className={linkStyle("/create-test")}>
        ➕ Create Test
      </Link>

      <Link to="/tests" className={linkStyle("/tests")}>
        📋 All Tests
      </Link>
    </div>
  );
}