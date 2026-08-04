import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails"; 
import MyCourses from "./pages/MyCourses"; 
import Profile from "./pages/Profile"; 
import LearnCourse from "./pages/LearnCourse"; 
import InstructorDashboard from "./pages/InstructorDashboard"; 
import CreateCourse from "./pages/CreateCourse"; 
import InstructorCourses from "./pages/InstructorCourses";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/courses" element={<Courses />} /> 

        <Route path="/my-courses" element={<MyCourses />} />  

        <Route path="/profile" element={<Profile />} /> 
        <Route
  path="/learn/:id"
  element={<LearnCourse />}
/> 
<Route
  path="/instructor/dashboard"
  element={<InstructorDashboard />}
/> 
<Route
  path="/instructor/create-course"
  element={<CreateCourse />}
/> 
<Route
  path="/instructor/courses"
  element={<InstructorCourses />}
/>

        <Route
          path="/courses/:id"
          element={<CourseDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;