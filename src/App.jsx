import { Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Header from "./users/components/Header"
import Home from "./users/pages/Home"
import Auth from "./pages/Auth"
import PagenotFound from "./pages/PagenotFound"
import Preloader from "./components/Preloader"
import { useEffect, useState } from "react"
import AllBooks from "./users/pages/AllBooks"
import Careers from "./users/pages/Careers"
import Contact from "./users/pages/Contact"
import Profile from "./users/pages/Profile"
import AdminHome from "./admin/pages/AdminHome"
import AdminCareers from "./admin/pages/AdminCareers"
import AdminBook from "./admin/pages/AdminBook"
import AdminSetting from "./admin/pages/AdminSetting"
import ViewBook from "./users/pages/ViewBook"
import PaymentSuccess from "./users/pages/PaymentSuccess"
import PaymentError from "./users/pages/PaymentError"

function App() {
  const [isLoading,setIsLoading]=useState(true)

  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(false)
    },7000)
  },[])


  return (
    <>
      
      <Routes>
        <Route path="/" element={isLoading?<Preloader/>:<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="register" element={<Auth register/>} />
         <Route path="/all-books" element={<AllBooks />} />
         {/* <Route path="/careers" element={<Careers />} /> */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
           <Route path="/profile" element={<Profile />} />
             <Route path="/view-book/:id" element={<ViewBook />} />

          


          
          <Route path="/admin-home" element={isLoading?<Preloader/>:<AdminHome />} />
           <Route path="/admin-book" element={<AdminBook />} />
           {/* <Route path="/admin-careers" element={<AdminCareers/>} /> */}
            <Route path="/admin-setting" element={<AdminSetting />} />


            <Route path="/payment-success" element={<PaymentSuccess/>} />
             <Route path="/payment-error" element={<PaymentError/>} />

         <Route path="/*" element={<PagenotFound />} />

      </Routes>
     

    </>
  )
}

export default App
