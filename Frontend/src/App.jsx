import { Route, Routes, BrowserRouter } from 'react-router-dom'
import MainWrapper from './layouts/mainWrapper'
import privateRoute from './layouts/privateRoute'
import { useContext, useEffect, useState } from 'react'

import Register from './views/auth/Register'
import Login from './views/auth/Login'
import Logout from './views/auth/Logout'
import ForgotPassword from './views/auth/ForgotPassword'
import CreateNewPassword from './views/auth/CreateNewPassword'
import Index from './views/base/Index'
import CourseDetail from './views/base/CourseDetail'
import Cart from './views/base/Cart'
import { cartContext, profileContext } from './views/plugin/Contex'
import apiInstance from './utils/axios'
import CartID from './views/plugin/CartId'
import Checkout from './views/base/Checkout'
import Success from './views/base/Success'
import Search from './views/base/Search'
import StudentProfile from './views/student/Profile'
import StudentChangePassword from './views/student/ChangePassword'
import StudentDashboard from './views/student/Dashboard'
import StudentCourses from './views/student/Courses'
import StudentCourseDetail from './views/student/CourseDetail'
import Wishlist from './views/student/Wishlist'
import UserData from './views/plugin/UserData'
import useAxios from './utils/useAxios'

import Dashboard from './views/instructor/Dashboard'
import Courses from './views/instructor/Courses'
import Review from './views/instructor/Review'
import Students from './views/instructor/Students'
import Earning from './views/instructor/Earning'
import Orders from './views/instructor/Orders'
import Coupon from './views/instructor/Coupon'
import TeacherNotification from './views/instructor/TeacherNotification'
import QA from './views/instructor/QA'
import ChangePassword from './views/instructor/ChangePassword'
import TeacherProfile from './views/instructor/Profile'
import CourseCreate from './views/instructor/CourseCreate'
import CourseEdit from './views/instructor/CourseEdit'

function App() {
  const [cartCount, setCartCount] = useState([])
  const [profile, setProfile] = useState([])
  useEffect(()=>{
    apiInstance.get(`course/cart-list/${CartID()}/`).then((res) =>{
      setCartCount(res.data?.length); 
    })

    useAxios().get(`user/profile/${UserData()?.user_id}/`).then((res) => {
      setProfile(res.data)
    })

  }, [])
  return (
    <cartContext.Provider value={[cartCount, setCartCount]}>
      <profileContext.Provider value={[profile, setProfile]}>
        <BrowserRouter>
          <MainWrapper>
            <Routes>
              <Route path="/register/" element={<Register />} />
              <Route path="/login/" element={<Login />} />
              <Route path="/logout/" element={<Logout />} />
              <Route path="/forgot-password/" element={<ForgotPassword />} />
              <Route path="/create-new-password/" element={<CreateNewPassword />} />

              {/* Base Router*/}
              <Route path="/" element={<Index />} />
              <Route path="/course-detail/:slug/" element={<CourseDetail />} />
              <Route path="/cart/" element={<Cart />} />
              <Route path="/checkout/:order_oid/" element={<Checkout />} />
              <Route path="/payment_success/:order_oid/" element={<Success />} />
              <Route path="/search/" element={<Search />} />
              <Route path="/student/profile/" element={<StudentProfile />} />
              <Route path="/student/change-password/" element={<StudentChangePassword />} />

              {/* Student Dashboard */}
              <Route path="/student/dashboard/" element={<StudentDashboard />} />
              <Route path="/student/courses/" element={<StudentCourses />} />
              <Route path="/student/courses/:enrollment_id/" element={<StudentCourseDetail />} />
              <Route path="/student/wishlist/" element={<Wishlist />} />

              {/* Teacher Dashboard */}
              <Route path="/instructor/dashboard/" element={<Dashboard />} />
              <Route path="/instructor/courses/" element={<Courses />} />
              <Route path="/instructor/reviews/" element={<Review />} />
              <Route path="/instructor/students/" element={<Students />} />
              <Route path="/instructor/earning/" element={<Earning />} />
              <Route path="/instructor/orders/" element={<Orders />} />
              <Route path="/instructor/coupon/" element={<Coupon />} />
              <Route path="/instructor/notifications/" element={<TeacherNotification />} />
              <Route path="/instructor/question-answer/" element={<QA />} />
              <Route path="/instructor/change-password/" element={<ChangePassword />} />
              <Route path="/instructor/profile/" element={<TeacherProfile />} />
              <Route path="/instructor/create-course/" element={<CourseCreate />} />
              <Route path="/instructor/edit-course/:course_id/" element={<CourseEdit />} />
              
            </Routes>
          </MainWrapper>
        </BrowserRouter>
      </profileContext.Provider>
    </cartContext.Provider>
  )
} 

export default App
