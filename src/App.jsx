import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Session from "./pages/admin/Session";
import SubjectPage from "./pages/admin/Subject";
import Examinee from "./pages/admin/Examinee";
import Examination from "./pages/admin/Examination";
import Question from "./pages/admin/Question";
import UserDashboard from "./pages/user/UserDashboard";
import Myexams from "./pages/user/Myexams";
import Myresults from "./pages/user/Myresults";
import Getexams from "./pages/user/Getexams";
import Message from "./pages/user/Message";
import ChangePassword from "./pages/user/ChangePassword";
import ReportGeneration from "./pages/admin/ReportGeneration";
import DashboardHome from "./pages/user/DashboardHome";
import AdminChangepassword from "./pages/admin/AdminChangepassword";
import MessageReply from "./pages/admin/MessageReply";
import AdminDashboardHome from "./pages/admin/AdminDashboardHome";



export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/Login" />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/adlogin" element={<AdminLogin/>}></Route>
        <Route path="/addash" element={<AdminDashboard/>}>
              <Route index element={<AdminDashboardHome/>}></Route>
              <Route path="session" element={<Session/>}></Route>
              <Route path="subject" element={<SubjectPage/>}></Route>
              <Route path="examinee" element={<Examinee/>}></Route>
              <Route path="examination" element={<Examination/>}></Route>
              <Route path="questionbank" element={<Question/>}></Route>
              <Route path="reportGeneration" element={<ReportGeneration/>}></Route>
              <Route path="changepassword" element={<AdminChangepassword/>}></Route>
              <Route path="messagereply" element={<MessageReply/>}></Route>
              
        </Route>
        <Route path="/userdash" element={<UserDashboard/>}>
        <Route index element={<DashboardHome/>}></Route>
        <Route path="myexams" element={<Myexams/>}></Route>
        <Route path="myresults" element={<Myresults/>}></Route>
        <Route path="getexams/:id" element={<Getexams/>}></Route>
        <Route path="message" element={<Message/>}></Route>
        <Route path="changepassword" element={<ChangePassword/>}></Route>
        </Route>
        </Routes>
    </Router>
  );
}
