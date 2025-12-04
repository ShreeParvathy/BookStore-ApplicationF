import { faGear, faHouse, faUserTie } from '@fortawesome/free-solid-svg-icons'
import { faBook } from '@fortawesome/free-solid-svg-icons/faBook'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateStatusContext } from '../../context/ContextShare'

const AdminSideBar = () => {
  const [homeStatus, setHomeStatus] = useState(false)
  const [bookStatus, setBookStatus] = useState(false)
  const [careerStatus, setCareerStatus] = useState(false)
  const [settingStatus, setSettingStatus] = useState(false)
  const [adminData, setAdminData] = useState({
    username: "",
    profile: ""
  })
  const navigate = useNavigate()
  const{adminProfileUpdateStatus} = useContext(adminProfileUpdateStatusContext)

  const filter = (data) => {
    if (data == "home") {
      navigate('/admin-home')
    }
    else if (data == "allbook") {
      navigate('/admin-book')
    }
    // else if(data=="careers"){
    //   navigate('/admin-careers')
    // }
    else if (data == "setting") {
      navigate('/admin-setting')
    }
    else {
      navigate("*")
    }
  }

  useEffect(() => {
    console.log(location.pathname);
    if (location.pathname == 'admin-home') {
      setHomeStatus(true)
    }
    else if (location.pathname == 'admin-careers') {
      setCareerStatus(true)

    }
    else if (location.pathname == 'admin-book') {
      setBookStatus(true)

    }
    else if (location.pathname == 'admin-setting') {
      setSettingStatus(true)

    }
    else {
      console.log("no such page");

    }

    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    setAdminData({ username: user.username, profile: user.profile })

  }, [adminProfileUpdateStatus])
  console.log(adminData);

  return (
    <>
      <div className="w-full md:w-64 bg-white shadow-md p-5 flex flex-col items-center">

  {/* Profile Image */}
  <img
    src={
      adminData.profile === ""
        ? "https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
        : `${serverURL}/upload/${adminData.profile}`
    }
    alt="Admin"
    className="w-36 h-36 object-cover rounded-full border"
  />

  {/* Username */}
  <h1 className="mt-4 text-lg font-semibold text-gray-800">
    {adminData.username}
  </h1>

  {/* Menu Options */}
  <div className="mt-8 w-full">
    {/* Home */}
    <div
      className="flex items-center mb-4 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded"
      onClick={() => filter("home")}
    >
      <input type="radio" id="home" name="filterPage" checked={homeStatus} readOnly />
      <label htmlFor="home" className="ml-3 flex items-center text-gray-700">
        <FontAwesomeIcon icon={faHouse} className="mr-3" />
        Home
      </label>
    </div>

    {/* All Book */}
    <div
      className="flex items-center mb-4 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded"
      onClick={() => filter("allbook")}
    >
      <input type="radio" id="allBook" name="filterPage" checked={bookStatus} readOnly />
      <label htmlFor="allBook" className="ml-3 flex items-center text-gray-700">
        <FontAwesomeIcon icon={faBook} className="mr-3" />
        All Books
      </label>
    </div>

    {/* Settings */}
    <div
      className="flex items-center mb-4 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded"
      onClick={() => filter("setting")}
    >
      <input type="radio" id="setting" name="filterPage" checked={settingStatus} readOnly />
      <label htmlFor="setting" className="ml-3 flex items-center text-gray-700">
        <FontAwesomeIcon icon={faGear} className="mr-3" />
        Settings
      </label>
    </div>
  </div>
</div>

    </>
  )
}

export default AdminSideBar