import { faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const AdminHeader = () => {
  const navigate=useNavigate()
  const logout = ()=>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate('/')
  }
  return (
    <>
   
   <div className="flex justify-between items-center px-20 py-3 shadow bg-pink-700">
  <div className="flex items-center">
    <img
      src="https://cdn.pixabay.com/photo/2016/10/26/10/05/book-1771073_1280.jpg"
      alt="Bookstore"
      className="w-12 h-12 object-cover"
    />
    <h1 className="ml-3 font-medium text-2xl">BOOK STORE</h1>
  </div>

  <button
    onClick={logout}
    className="px-4 py-2 border border-black rounded hover:bg-black hover:text-white transition"
  >
    <FontAwesomeIcon icon={faPowerOff} /> Logout
  </button>
</div>
    <marquee behavior="" direction="left" className='p-3 bg-gray-900 text-white'>
        <p>Welcome Admin.. you're all set to manage and monitor the system lets got to work</p>
    </marquee>
    </>
  )
}

export default AdminHeader