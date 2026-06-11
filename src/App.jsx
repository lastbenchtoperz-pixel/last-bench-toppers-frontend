import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminRoute from "./components/AdminRoute";

// Import all pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PYQs from "./pages/PYQs";
import Notes from "./pages/Notes";
import Papers from "./pages/Papers";
import Announcements from "./pages/Announcements";
import AiSummary from "./pages/AiSummary";
import AdminPanel from "./pages/AdminPanel";
import AdminDashboard from "./pages/AdminDashboard";
import AIStudyAssistant from "./pages/AIStudyAssistant";

function App() {
  return (
    <BrowserRouter>
      {/* Global Navigation bar that updates on the hard-refresh from your Login file */}
      <Navbar />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Main Application Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/papers" element={<Papers />} />
        <Route path="/pyqs" element={<PYQs />} />
        <Route path="/announcements" element={<Announcements />} />
        
        {/* AI Enhancement Features */}
        <Route path="/ai-summary" element={<AiSummary />} />
        <Route path="/ai" element={<AIStudyAssistant />} />
        
        {/* Protected Administration Routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/upload"
          element={
            <AdminRoute>
              <AdminPanel />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;