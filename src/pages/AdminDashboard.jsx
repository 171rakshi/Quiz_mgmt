import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const res = await API.get("/admin/dashboard");
            setData(res.data);
        };

        fetchData();
    }, []);

    if (!data) return <p className="text-center mt-5">Loading...</p>;

    return (
        <div className="d-flex bg-light">

            <Sidebar />

            <div className="flex-grow-1">
                <Navbar />

                <div className="p-4">

                    <h3 className="mb-4 fw-bold">Dashboard</h3>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div
                                className="card stat-card text-white shadow"
                                style={{ background: "linear-gradient(45deg, #6a11cb, #2575fc)" }}
                            >
                                <div className="card-body">
                                    <h6>Total Tests</h6>
                                    <h2>{data.totalTests}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card text-white shadow" style={{ background: "linear-gradient(45deg, #ff7e5f, #feb47b)" }}>
                                <div className="card-body">
                                    <h6>Total Users</h6>
                                    <h2>{data.totalUsers}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card text-white shadow" style={{ background: "linear-gradient(45deg, #43cea2, #185a9d)" }}>
                                <div className="card-body">
                                    <h6>Total Attempts</h6>
                                    <h2>{data.totalAttempts}</h2>
                                </div>
                            </div>
                        </div>

                    </div>


                    <div className="mt-5">

                        <div className="card shadow">
                            <div className="card-body">

                                <h5 className="mb-3">Recent Attempts</h5>

                                <table className="table table-hover">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>User</th>
                                            <th>Test</th>
                                            <th>Percentage</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {data.recentAttempts.map((a, i) => (
                                            <tr key={i}>
                                                <td>{a.user?.name}</td>
                                                <td>{a.test?.title}</td>
                                                <td>
                                                    <span className="badge bg-success">
                                                        {a.percentage}%
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
}