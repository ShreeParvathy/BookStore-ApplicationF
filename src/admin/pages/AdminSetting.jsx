import React, { useContext, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenNib } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { updateProfileApi } from '../../services/allApi'
import { useEffect } from 'react'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateStatusContext } from '../../context/ContextShare'



const AdminSetting = () => {

    const [adminDetails, setAdminDetails] = useState({
        username: "",
        password: "",
        cpassword: "",
        profile: ""
    })


    const [preview, setPreview] = useState("");
    const [token, setToken] = useState("");
    const [existingProfileImage, setExistingProfileImage] = useState("");
    const [updateStatus,setUpdateStatus] = useState([]);
    const {setAdminProfileUpdateStatus}= useContext(adminProfileUpdateStatusContext)

    console.log(adminDetails)

    const handleAddFile = (e) => {
        setAdminDetails({ ...adminDetails, profile: e.target.files[0] });


        if (e.target.files[0] != "") {
            const url = URL.createObjectURL(e.target.files[0])
            setPreview(url)
        }
    }
    console.log(preview);

    const handleReset = () => {
       if (sessionStorage.getItem("token")) {
            // const token = sessionStorage.getItem("token");
            // setToken(token);
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setAdminDetails({ username: user.username, password: user.password, cpassword: user.password })
            setExistingProfileImage(user.profile)
        }
        setPreview("")
    }

    const handleAdd = async () => {
        const { username, password, cpassword, profile } = adminDetails
        console.log(username, password, cpassword, profile);

        if (!username || !password || !cpassword ) {
            toast.info("please add complete details")
        } else {

            if (password != cpassword) {
                toast.warning("Password Must Match ")
            } else {
                if (preview) {

                    const reqbody = new FormData()

                    for (let key in adminDetails) {
                        reqbody.append(key, adminDetails[key])
                    }

                    const reqHeader = {
                        "Authorization": `Bearer ${token}`
                    };

                    const result = await updateProfileApi(reqbody, reqHeader)
                    console.log(result);
                    if(result.status == 200){
                        toast.success("Profile Updated SuccessFully!!")
                        sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                        setUpdateStatus(result.data)
                        setAdminProfileUpdateStatus(result.data)
                    }else{
                        toast.error("Something Went Wrong!!!")
                        setUpdateStatus(result)
                    }

                }else{
                    const reqHeader = {
                        "Authorization": `Bearer ${token}`
                    };

                    const result = await updateProfileApi({username,password,profile:existingProfileImage},reqHeader)
                    console.log(result);
                    if(result.status == 200){
                        toast.success("Profile Updated SuccessFully!!")
                        sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                        setUpdateStatus(result.data)
                        setAdminProfileUpdateStatus(result.data)

                    }else{
                        toast.error("Something Went Wrong!!!")
                        setUpdateStatus(result)
                    }
                }
            }
        }
    }



    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const token = sessionStorage.getItem("token");
            setToken(token);
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setAdminDetails({ username: user.username, password: user.password, cpassword: user.password })
            setExistingProfileImage(user.profile)
        }
    }, [updateStatus])
    console.log(existingProfileImage)

    return (
        <>
      <AdminHeader />

<div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] min-h-screen">

  {/* Sidebar */}
  <div className="bg-blue-200 flex flex-col items-center py-6">
    <AdminSideBar />
  </div>

  {/* Main Content */}
  <div className="p-6 text-center">

    <h1 className="text-3xl font-semibold py-5">Settings</h1>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto py-10">

      {/* Left Description */}
      <div className="text-gray-700 leading-relaxed px-4">
        <p>
          Tempora obcaecati quibusdam deleniti expedita nobis dolores reprehenderit,
          ducimus maxime perspiciatis mollitia dolorum deserunt nam unde culpa corporis
          sit ullam incidunt suscipit. <br /><br />
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, aut pariatur
          error ad ducimus tempore optio temporibus? Modi ipsa beatae necessitatibus
          incidunt amet, asperiores mollitia! Adipisci nisi eaque libero harum!
        </p>
      </div>

      {/* Profile Settings Card */}
      <div className="bg-blue-100 rounded-xl shadow-md p-6 w-full mx-auto">

        {/* Profile Image Upload */}
        <label
          htmlFor="imgFile"
          className="cursor-pointer flex flex-col items-center justify-center relative mb-6"
        >
          <input
            onChange={handleAddFile}
            id="imgFile"
            type="file"
            className="hidden"
          />

          <img
            src={
              existingProfileImage === ""
                ? preview || "https://cdn-icons-png.freepik.com/512/5951/5951752.png"
                : preview || `${serverURL}/upload/${existingProfileImage}`
            }
            alt="User"
            className="w-[160px] h-[160px] rounded-full object-cover border-4 border-white shadow-md"
          />

          {/* Smaller Edit Button */}
          <div className="absolute bottom-3 right-[38%] bg-white p-1 rounded-full shadow-md">
            <FontAwesomeIcon icon={faPenNib} className="text-blue-600 text-sm" />
          </div>
        </label>

        {/* Input Fields */}
        <div className="space-y-4 px-4">

          <input
            value={adminDetails.username}
            onChange={(e) =>
              setAdminDetails({ ...adminDetails, username: e.target.value })
            }
            type="text"
            placeholder="Username"
            className="p-3 rounded-lg border border-gray-400 bg-amber-50 w-full focus:ring focus:ring-blue-300"
          />

          {/* Display password instead of hiding */}
          <input
            value={adminDetails.password}
            onChange={(e) =>
              setAdminDetails({ ...adminDetails, password: e.target.value })
            }
            type="text"
            placeholder="Password"
            className="p-3 rounded-lg border border-gray-400 bg-amber-50 w-full focus:ring focus:ring-blue-300"
          />

          <input
            value={adminDetails.cpassword}
            onChange={(e) =>
              setAdminDetails({ ...adminDetails, cpassword: e.target.value })
            }
            type="text"
            placeholder="Confirm Password"
            className="p-3 rounded-lg border border-gray-400 bg-amber-50 w-full focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">

          <button
            onClick={handleReset}
            type="button"
            className="bg-amber-600 text-white px-6 py-2 rounded-lg shadow hover:bg-amber-700 transition"
          >
            Reset
          </button>

          <button
            onClick={handleAdd}
            type="button"
            className="bg-green-700 text-white px-6 py-2 rounded-lg shadow hover:bg-green-800 transition"
          >
            Submit
          </button>

        </div>

      </div>
    </div>
  </div>
</div>

<ToastContainer theme="colored" position="top-center" autoClose={2000} />
<Footer />


        </>
    )
}

export default AdminSetting