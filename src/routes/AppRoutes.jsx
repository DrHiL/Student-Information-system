import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login.jsx";
import Home from "../pages/student/Home.jsx";
import ClassSchedule from "../pages/student/ClassSchedule.jsx";
import Examination from "../pages/student/Examination.jsx";
import Profile from "../pages/student/Profile.jsx";
import IDCard from "../pages/student/IDCard.jsx";
import AdminHome from "../pages/admin/AdminHome.jsx";
import AdminAnnouncements from "../pages/admin/AdminAnnouncements.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/student/home" element={<Home />} />
      <Route path="/student/class-schedule" element={<ClassSchedule />} />
      <Route path="/student/examination" element={<Examination />} />
      <Route path="/student/profile" element={<Profile />} />
      <Route path="/student/id-card" element={<IDCard />} />
      <Route path="/admin/home" element={<AdminHome />} />
      <Route path="/admin/announcements" element={<AdminAnnouncements />} />
    </Routes>
  );
}

export default AppRoutes;