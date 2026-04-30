import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateTest from "./pages/CreateTest";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import TestPage from "./pages/TestPage";
import ResultPage from "./pages/ResultPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import Tests from "./pages/AllTests";
import AdminTestView from "./pages/AdminTestView";
import EditTest from "./pages/EditTest";

function App() {   
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/test/:id" element={<AdminTestView />} />
        <Route path="/admin/edit/:id" element={<EditTest />} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-test" element={<CreateTest />} />
        <Route path="/result/:id" element={<ResultPage />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/user" element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        } />

        <Route path="/test/:id" element={<TestPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;