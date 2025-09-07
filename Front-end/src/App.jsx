import {Routes,Route,Navigate, BrowserRouter} from "react-router-dom"
import Login from "./pages/Login.jsx"
import AdminDashboard from './pages/AdminDashboard.jsx'
import AttendanceCheckerDashboard from "./pages/AttendanceCheckerDashboard.jsx"
import PrivateRoutes from "./utils/PrivateRoutes.jsx"
import RoleBasedRoutes from "./utils/RoleBasedRoutes.jsx"
import AdminSummary from "./components/dashboard/AdminSummery.jsx"
import StudentList from "./components/students/StudentList.jsx"
import CourseList from "./components/courses/CourseList.jsx"
import AddCourse from "./components/courses/AddCourse.jsx"
import EditCourse from "./components/courses/EditCourse.jsx"
import List from './components/teachers/List.jsx'
import Add from './components/teachers/Add.jsx'
import Edit from "./components/teachers/Edit.jsx"
import View from "./components/teachers/View.jsx"
import AddStudent from "./components/students/AddStudent.jsx"
import EditStudent from "./components/students/EditStudent.jsx"
import Users from "./components/users/Users.jsx"
import Setting from "./components/settings/Setting.jsx"



function App() {
 

  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Navigate to="/admin-dashboard"/>}></Route>
    <Route path="/login" element={<Login/>}></Route>

    <Route path="/admin-dashboard" element={
      <PrivateRoutes>
        <RoleBasedRoutes requiredRole={["admin"]}>
          <AdminDashboard/>
        </RoleBasedRoutes>
      </PrivateRoutes>

      }>
        <Route index element={<AdminSummary/>} ></Route>
        <Route path="/admin-dashboard/students" element={<StudentList/>} ></Route>
        <Route path="/admin-dashboard/add-student" element={<AddStudent/>} ></Route>
        <Route path="/admin-dashboard/student/:id" element={<EditStudent/>} ></Route>
        <Route path="/admin-dashboard/course" element={<CourseList/>} ></Route>
        <Route path="/admin-dashboard/add-course" element={<AddCourse/>} ></Route>
        <Route path="/admin-dashboard/course/:id" element={<EditCourse/>} ></Route>
        <Route path="/admin-dashboard/teacher" element={<List />} ></Route>
        <Route path="/admin-dashboard/add-teacher" element={<Add/>} ></Route>
        <Route path="/admin-dashboard/teacher/:id" element={<Edit/>} ></Route>
        <Route path="/admin-dashboard/teacher/:id" element={<View/>} ></Route>
        <Route path="/admin-dashboard/users" element={<Users/>} />
        <Route path="/admin-dashboard/setting" element={<Setting/>} />
        
      </Route>

    <Route path="/attendance-checker-dashboard" element={<AttendanceCheckerDashboard/>}></Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App
