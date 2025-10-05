import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MyReports from './pages/my-reports';
import ChatAssistant from './pages/chat-assistant';
import Dashboard from './pages/dashboard';
import UploadReport from './pages/upload-report';
import ProfileSettings from './pages/profile-settings';
import Login from './pages/auth/Login';
import SignUp from './pages/auth/SignUp';
import VerifyEmail from './pages/auth/VerifyEmail';
import ResendVerification from './pages/auth/ResendVerification';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ChatAssistant />} />
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/chat-assistant" element={<ChatAssistant />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload-report" element={<UploadReport />} />
        <Route path="/profile-settings" element={<ProfileSettings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/resend-verification" element={<ResendVerification />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;