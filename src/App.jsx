import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import SupervisorDashboard from "./pages/SupervisorDashboard";
import EventSup from "./pages/EventSup";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { theme } from "./theme";
import SupervisorTask from "./pages/SupervisorTask";
import LeadDashboard from "./pages/Lead/LeadDashboard";
import LeadEvent from "./pages/Lead/LeadEvent";
import TeamLeadDashboard from "./pages/TeamLeads/TeamLeadDashboard";
import TeamLeadEvent from "./pages/TeamLeads/TeamLeadEvent";
import TeamMemberDashboard from "./pages/TeamMember/TeamMemberDashboard";
import TeamMemberEvent from "./pages/TeamMember/TeamMemberEvent";
import AdminDashboard from "./pages/admin/adminDashboard";
import ForgetPassword from "./components/ForgetPassword";
import OTP from "./components/OTP";
import ChangePassword from "./components/ChangePassword";







function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  React.useEffect(() => {
    document.documentElement.style.setProperty("--primary", theme.primary);
    document.documentElement.style.setProperty("--accent", theme.accent);
    document.documentElement.style.setProperty("--warm", theme.warm);
    document.documentElement.style.setProperty("--bg", theme.bg);
    document.documentElement.style.setProperty("--surface", theme.surface);
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<SignInPage />} />

          <Route
            path="/supervisordashboard"
            element={<SupervisorDashboard />}
          />

          <Route path="/eventSup/:tenure" element={<EventSup />} />
          <Route path="/supervisortask/:tenureId/:eventId/:eventname" element={<SupervisorTask />} />
          {/* jahan behjnai hain wahan same name hone chaiye */}
          <Route path="/leaddashboard" element={<LeadDashboard />} />
          <Route path="/leadevent/:tenureId/:eventId/:eventname" element={<LeadEvent />} />
          <Route path="/teamleaddashboard" element={<TeamLeadDashboard />} />
          <Route path="/teamleadevent/:tenureId/:eventId/:eventname" element={<TeamLeadEvent/>} />
          <Route path="/teammemberdashboard" element={<TeamMemberDashboard/>} />
          <Route path="/teammemberevent/:tenureId/:eventId/:eventname" element={<TeamMemberEvent/>} />
          <Route path="/admindashboard" element={<AdminDashboard/>} />
          <Route path="/forgetpassword" element={<ForgetPassword/>} />
          <Route path="/otp" element={<OTP/>} />
          <Route path="/changepassword" element={<ChangePassword/>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
