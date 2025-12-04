import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { allBookAdminApi, allBookApi, approveBookApi, getAllUsersApi} from '../../services/allApi'

 

const AdminBook = () => {
  const [booklist, setBookList] = useState(true);
  const [userStatus, setUserStatus] = useState(false);
  const [bookDetails, setBookDetails] = useState([]);
   const [token, setToken] = useState("");
    const [approveStatus, setApproveStatus] = useState(false);
      const [allUsers, setAllUsers] = useState([]);
   


  const getAllBooksAdmin= async(token)=>{
    const reqHeader={
      "Authorization":`Bearer ${token}`
    }
    const result = await allBookAdminApi(reqHeader);
    console.log(result);
    if(result.status==200){
      setBookDetails(result.data)
    }

  };
  console.log(bookDetails);

  const approveBook=async(data)=>{
    console.log(data);
    const reqHeader={
      Authorization:`Bearer ${token}`,
      
    }
    console.log(reqHeader);
    const result=await approveBookApi(data,reqHeader);
    console.log(result);
    if(result.status==200){
      setApproveStatus(true)
    }
      
    
  }

  const getAllUsers=async()=>{
    const reqHeader={
      Authorization:`Bearer ${token}`,
      
    }
    const result=await getAllUsersApi(reqHeader)
    console.log(result.data);
    setAllUsers(result.data)
    
  
  }

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const token= sessionStorage.getItem("token");
      getAllBooksAdmin(token)
      setToken(token)
    }
    if(userStatus==true){
      getAllUsers(token)
    }
  },[approveStatus,userStatus,booklist])




  return (
    <>
      <AdminHeader />

<div className="grid grid-cols-1 md:grid-cols-[18rem_1fr] min-h-screen">

  {/* Sidebar */}
  <div className="bg-blue-100 flex justify-center md:justify-start">
    <AdminSideBar />
  </div>

  {/* Main Content */}
  <div className="w-full p-4">

    {/* Tabs */}
    <div className="flex justify-center items-center my-5 space-x-6">

      {/* Sell Book Tab */}
      <p
        onClick={() => { setBookList(true); setUserStatus(false); }}
        className={`p-4 cursor-pointer transition ${
          booklist
            ? 'text-blue-800 border-b-4 border-blue-800 font-semibold'
            : 'text-gray-600 border-b border-gray-300 hover:text-black'
        }`}
      >
        Sell Book
      </p>

      {/* Sold History */}
      <p
        onClick={() => { setBookList(false); setUserStatus(true); }}
        className={`p-4 cursor-pointer transition ${
          userStatus
            ? 'text-blue-800 border-b-4 border-blue-800 font-semibold'
            : 'text-gray-600 border-b border-gray-300 hover:text-black'
        }`}
      >
        Sold History
      </p>
    </div>

    {/* Sell Book List */}
    {booklist && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-2">

        {bookDetails?.length > 0 ? (
          bookDetails.map((item) => (
            <div
              className={`rounded overflow-hidden shadow-md p-3 transition ${
                item?.status === 'sold' ? 'opacity-60' : 'shadow-lg'
              }`}
              key={item?._id}
            >
              <img
                src={item?.imageurl}
                alt="Book"
                className="w-full h-72 object-cover rounded"
              />

              <div className="p-4 text-center">
                <p className="text-gray-600 font-semibold">{item?.author}</p>
                <h3 className="text-xl font-bold my-2">{item?.title}</h3>
                <p className="text-green-600 font-semibold mb-3">${item?.dprice}</p>

                {/* Approve Button */}
                {item?.status === "pending" && (
                  <button
                    onClick={() => approveBook(item)}
                    className="bg-green-500 w-full text-white py-2 rounded hover:bg-white hover:text-green-600 hover:border hover:border-green-500 transition"
                  >
                    Approve
                  </button>
                )}

                {/* Approved Icon */}
                {item?.status === "approved" && (
                  <div className="flex justify-end">
                    <img
                      src="https://as1.ftcdn.net/jpg/03/22/80/06/1000_F_322800646_UoY0E0MJRAmr9EjzA2UjDvNy1IsJuRaF.jpg"
                      alt="approved"
                      className="w-10 h-10"
                    />
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full">No books available...</p>
        )}

      </div>
    )}

    {/* User List */}
    {userStatus && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">

        {allUsers?.length > 0 ? (
          allUsers.map((user) => (
            <div
              key={user?._id}
              className="bg-gray-100 p-6 rounded shadow-md max-w-sm w-full"
            >
              <h2 className="text-red-600 font-semibold mb-3">
                ID: {user?._id}
              </h2>

              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={
                    user?.profile
                      ? user.profile === ""
                        ? "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
                        : user?.profile
                      : "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
                  }
                  alt="User"
                  className="w-16 h-16 rounded-full object-cover"
                />

                <span className="text-blue-600 font-medium text-lg">
                  {user?.username}
                </span>
              </div>

              <p className="text-gray-700 text-sm">{user?.email}</p>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full">
            No users registered yet!
          </p>
        )}

      </div>
    )}

  </div>
</div>

<Footer />

    </>
  )
}

export default AdminBook