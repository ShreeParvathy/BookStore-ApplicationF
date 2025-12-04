import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../users/components/Header'
import Footer from '../components/Footer'
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allApi'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

const Auth = ({ register }) => {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  console.log(userDetails);
  const navigate = useNavigate()

  const handleRegister = async() => {
    const { username, email, password } = userDetails

    if (!username || !email || !password) {
      toast.info("please fill the form completely..")
    } else {
      const result = await registerAPI({ username, email, password, profile:"" })
      console.log(result);
      if (result.status == 200) {
        toast.success("register Sucessfull..")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate('/login')
      } else if (result.status == 400) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }

    }
  }

  const handleLogin=async()=>{
    const { email, password } = userDetails

    if (!email || !password) {
      toast.info("please fill the form completely..")
    } else {
      const result=await loginAPI({email,password})
      console.log(result);
      if(result.status==200){
        toast.success("login Successfull...")
        sessionStorage.setItem("existingUser",JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token",result.data.token)
       setTimeout(()=>{
        if(result.data.existingUser.email== "bookAdmin@gmail.com"){
          navigate("/admin-home")
        }else{
          navigate("/")
        }
       },2500)
       }else  if(result.status == 404){
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""

        })

       }else if(result.status == 401){
        toast.warning(result.response.data)
         setUserDetails({
          username: "",
          email: "",
          password: ""

        })

       }else{
         toast.error(result.response.data)
         setUserDetails({
          username: "",
          email: "",
          password: ""

        })

       }
      

    }

  }

  const handleGoogleLogin=async(credentialResponse)=>{
    const details=jwtDecode(credentialResponse.credential)
    console.log(details);

    const result=await googleLoginAPI({username:details.name,email:details.email,password:"googlepswd",profile:details.picture})
    console.log(result);
    if(result.status==200){
      toast.success("Login SucessFully.....")
       sessionStorage.setItem("existingUser",JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token",result.data.token)
       setTimeout(()=>{
        if(result.data.existingUser.email== "bookAdmin@gmail.com"){
          navigate("/admin-home")
        }else{
          navigate("/")
        }
       },2500)
    
    }else{
      toast.error("Something went wrong!!!")
    }
    
    
  }

  return (
    <>
    <Header />

<div id="authPage" className="min-h-screen flex justify-center items-center bg-black py-10">
  <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">

    <div className="flex flex-col items-center">
      <div className="w-20 h-20 rounded-full border border-gray-400 flex justify-center items-center bg-gray-900">
        <FontAwesomeIcon icon={faUser} className="text-white fa-2x" />
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mt-5">BOOK STORE</h1>
      <p className="text-lg text-gray-600 mt-2">
        {register ? "Create an account" : "Welcome back"}
      </p>
    </div>

    <form className="mt-6">

      {register && (
        <div className="mb-4">
          <input
            value={userDetails.username}
            onChange={(e) =>
              setUserDetails({ ...userDetails, username: e.target.value })
            }
            type="text"
            placeholder="Full Name"
            className="p-3 bg-gray-100 rounded w-full outline-none border border-gray-300 focus:border-gray-500"
          />
        </div>
      )}

      <div className="mb-4">
        <input
          value={userDetails.email}
          onChange={(e) =>
            setUserDetails({ ...userDetails, email: e.target.value })
          }
          type="email"
          placeholder="Email Address"
          className="p-3 bg-gray-100 rounded w-full outline-none border border-gray-300 focus:border-gray-500"
        />
      </div>

      <div className="mb-1">
        <input
          value={userDetails.password}
          onChange={(e) =>
            setUserDetails({ ...userDetails, password: e.target.value })
          }
          type="password"
          placeholder="Password"
          className="p-3 bg-gray-100 rounded w-full outline-none border border-gray-300 focus:border-gray-500"
        />
      </div>

      <div className="flex justify-between mb-4">
        <p className="text-xs text-gray-500">*</p>
        {!register && (
          <p className="text-xs text-blue-600 underline cursor-pointer">
            Forget Password?
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={register ? handleRegister : handleLogin}
        className="bg-green-700 hover:bg-green-800 text-white w-full p-3 rounded-lg font-semibold"
      >
        {register ? "REGISTER" : "LOGIN"}
      </button>

      {!register && (
        <>
          <p className="text-center text-sm text-gray-400 mt-4 mb-2">
            — or continue with —
          </p>

          <div className="flex justify-center mb-4">
            <GoogleLogin
              width="260px"
              onSuccess={(cred) => handleGoogleLogin(cred)}
              onError={() => console.log("Login Failed")}
            />
          </div>
        </>
      )}

      <p className="text-center text-gray-700 mt-3 text-sm">
        {register ? (
          <>
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold">Login</Link>
          </>
        ) : (
          <>
            New to Book Store?{" "}
            <Link to="/register" className="text-blue-600 font-semibold">Register</Link>
          </>
        )}
      </p>
    </form>
  </div>
</div>

<ToastContainer theme="colored" position="top-center" autoClose={2000} />
<Footer />


    </>
  )
}

export default Auth