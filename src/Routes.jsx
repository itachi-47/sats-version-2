import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import TimetableGenerator from './pages/timetable-generator';
import Login from './pages/login';
import SubjectManagement from './pages/subject-management';
import StudentDashboard from './pages/student-dashboard';
import RoomManagement from './pages/room-management';
import FacultyManagement from './pages/faculty-management';
import TimetableView from './pages/timetable-view';
import FacultyDashboard from './pages/faculty-dashboard';
import Signup from './pages/signup';
import UserManagement from './pages/user-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/timetable-generator" element={<TimetableGenerator />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/subject-management" element={<SubjectManagement />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/room-management" element={<RoomManagement />} />
        <Route path="/faculty-management" element={<FacultyManagement />} />
        <Route path="/timetable-view" element={<TimetableView />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
