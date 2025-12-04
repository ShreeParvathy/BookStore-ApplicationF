import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faXTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons'
import React, { useContext, useEffect, useState } from 'react'
import { faAddressCard, faBars, faUser } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { faPowerOff } from '@fortawesome/free-solid-svg-icons/faPowerOff'
import { userProfileUpdateStatusContext } from '../../context/ContextShare'
import { serverURL } from '../../services/serverURL'



const Header = () => {
  const [status, setStatus] = useState(false)
  const [dropDownStatus, setDropDownStatus] = useState(false)
  const [token, setToken] = useState("")
  const [profile, setProfile] = useState("")
  const { userProfileUpdateStatus } = useContext(userProfileUpdateStatusContext)

 const navigate = useNavigate()

 const handleLogout = ()=>{
  sessionStorage.removeItem("existingUser")
  sessionStorage.removeItem("token")
  navigate("/")
 }

  useEffect(() => {
    if(sessionStorage.getItem("token")){
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setProfile(user.profile)
    }
  }, [userProfileUpdateStatus])

  console.log(token);

  return (

    <>
      <div className="md:grid grid-cols-3 bg-amber-950 text-white p-3 items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="https://toppng.com/uploads/preview/books-logo-1489798288-clipart-of-books-11563169897rkzwr0asfy.png"
            alt="bookstore"
            className="w-12 h-12"
          />
        </div>

        {/* Heading */}
        <div className="flex justify-center items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-center tracking-wide">
            BOOK STORE
          </h1>
        </div>

        {/* Social Icons + Login/Desktop Only */}
        <div className="md:flex justify-end items-center hidden gap-4">
          <FontAwesomeIcon icon={faInstagram} size="xl" className="cursor-pointer" />
          <FontAwesomeIcon icon={faXTwitter} size="xl" className="cursor-pointer" />
          <FontAwesomeIcon icon={faFacebook} size="xl" className="cursor-pointer" />

          {!token ? (
            <Link to="/login">
              <button className="border border-white text-white rounded px-3 py-2 ms-3 hover:bg-white hover:text-amber-950 transition">
                <FontAwesomeIcon icon={faUser} /> Login
              </button>
            </Link>
          ) : (
            <div className="relative inline-block text-left">
              <button
                type="button"
                onClick={() => setDropDownStatus(!dropDownStatus)}
                className="inline-flex items-center gap-2 bg-white text-amber-900 px-3 py-2 rounded shadow hover:bg-gray-100"
              >
                 <img src={profile == "" ? "https://img.icons8.com/fluent/1200/user-male-circle.jpg" : profile.startsWith('https://lh3.googleusercontent.com/') ? profile : `${serverURL}/upload/${profile}`} alt="Profile pic" style={{ width: "10px", height: "10px", margin: "20px", borderRadius: "50%" }} />
              </button>

              {dropDownStatus && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-700 rounded shadow-md ring-1 ring-black/10">
                  <Link to="/profile">
                    <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                     <img src={profile == "" ? "https://img.icons8.com/fluent/1200/user-male-circle.jpg" : profile.startsWith('https://lh3.googleusercontent.com/') ? profile : `${serverURL}/upload/${profile}`} alt="Profile pic" style={{ width: "10px", height: "10px", margin: "20px", borderRadius: "50%" }} />
                      Profile
                    </p>
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                    <FontAwesomeIcon icon={faPowerOff} className="me-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="p-3 w-full bg-amber-900 text-white md:flex justify-center">
        {/* Mobile header */}
        <div className="flex justify-between px-3 md:hidden">
          <span
            onClick={() => setStatus(!status)}
            className="text-2xl cursor-pointer"
          >
            <FontAwesomeIcon icon={faBars} />
          </span>

          {!token ? (
            <Link to="/login">
              <button className="border border-white rounded px-3 py-2 ms-3 hover:bg-white hover:text-amber-900 transition">
                <FontAwesomeIcon icon={faUser} className="me-2" /> Login
              </button>
            </Link>
          ) : (
            <button className="bg-white text-amber-900 px-3 py-2 rounded shadow">
               <img src={profile == "" ? "https://img.icons8.com/fluent/1200/user-male-circle.jpg" : profile.startsWith('https://lh3.googleusercontent.com/') ? profile : `${serverURL}/upload/${profile}`} alt="Profile pic" style={{ width: "150px", height: "150px", margin: "20px", borderRadius: "50%" }} />
            </button>
          )}
        </div>

        {/* Nav Items */}
        <ul
          className={`${status ? "block" : "hidden"
            } md:flex justify-center text-lg font-medium`}
        >
          <Link to="/">
            <li className="mx-4 mt-3 md:mt-0 hover:text-gray-300 transition">
              Home
            </li>
          </Link>

          <Link to="/all-books">
            <li className="mx-4 mt-3 md:mt-0 hover:text-gray-300 transition">
              Books
            </li>
          </Link>

          <Link to="/contact">
            <li className="mx-4 mt-3 md:mt-0 hover:text-gray-300 transition">
              Contact
            </li>
          </Link>
        </ul>
      </nav>

    </>



  )
}

export default Header