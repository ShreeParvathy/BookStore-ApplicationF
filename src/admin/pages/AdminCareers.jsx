import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faTrashCan, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

const AdminCareers = () => {
  const [jobModalStatus,setJobModalStatus] = useState(false)
  const [jobStatus, setJobStatus] = useState(true)
  const [applicantStatus, setApplicantStatus] = useState(false)

  return (
    <>
      <AdminHeader />

<div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] min-h-screen">

  {/* Sidebar */}
  <div className="bg-blue-100 flex flex-col items-center py-4">
    <AdminSideBar />
  </div>

  {/* Main Section */}
  <div className="p-6">

    <h2 className="text-2xl font-semibold text-center mb-8">Careers</h2>

    {/* Tabs */}
    <div className="flex justify-center space-x-6 mb-10">
      <p
        onClick={() => { setJobStatus(true); setApplicantStatus(false); }}
        className={`cursor-pointer px-4 py-2 text-lg ${
          jobStatus
            ? "text-blue-800 border-b-4 border-blue-800 font-semibold"
            : "text-gray-600 hover:text-black border-b border-gray-300"
        }`}
      >
        Book List
      </p>

      <p
        onClick={() => { setJobStatus(false); setApplicantStatus(true); }}
        className={`cursor-pointer px-4 py-2 text-lg ${
          applicantStatus
            ? "text-blue-800 border-b-4 border-blue-800 font-semibold"
            : "text-gray-600 hover:text-black border-b border-gray-300"
        }`}
      >
        Users
      </p>
    </div>

    {/* ====================== JOB LIST ======================= */}
    {jobStatus && (
      <div>

        {/* Search + Add Job Section */}
        <div className="flex flex-wrap justify-between items-center gap-4 mx-6">

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search By Title"
              className="border border-gray-300 px-3 py-2 rounded w-72"
            />
            <button className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-white hover:text-blue-700 hover:border hover:border-blue-700 transition">
              Search
            </button>
          </div>

          <button
            onClick={() => setJobModalStatus(true)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-white hover:text-green-700 hover:border hover:border-green-700 transition"
          >
            Add Job +
          </button>

        </div>

        {/* ====================== MODAL ======================= */}
        {jobModalStatus && (
          <div className="fixed inset-0 z-20 flex items-center justify-center bg-black bg-opacity-50 p-4">

            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden">

              {/* Modal Header */}
              <div className="bg-gray-900 p-4 flex justify-between items-center">
                <h1 className="text-white text-xl font-semibold">Application Form</h1>
                <FontAwesomeIcon
                  icon={faXmark}
                  className="text-white text-2xl cursor-pointer"
                  onClick={() => setJobModalStatus(false)}
                />
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">

                {[
                  "Job Title",
                  "Location",
                  "Job Type",
                  "Salary",
                  "Qualification",
                  "Experience"
                ].map((placeholder, index) => (
                  <input
                    key={index}
                    type="text"
                    placeholder={placeholder}
                    className="p-2 border border-gray-400 rounded w-full focus:outline-blue-700"
                  />
                ))}

                <textarea
                  rows={3}
                  placeholder="Description"
                  className="p-2 border border-gray-400 rounded w-full"
                ></textarea>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-4">

                  <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-white hover:text-green-700 hover:border hover:border-green-700 transition">
                    Submit
                  </button>

                  <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-white hover:text-orange-700 hover:border hover:border-orange-700 transition">
                    Reset
                  </button>

                </div>

              </div>
            </div>
          </div>
        )}

        {/* =================== Job Card =================== */}
        <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-300 p-6 mt-10 rounded">

          <div className="flex justify-between items-center border-b pb-3">
            <h2 className="text-xl font-semibold text-gray-800">Job Title</h2>

            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-white hover:text-red-700 hover:border hover:border-red-700 transition">
              Delete <FontAwesomeIcon icon={faTrashCan} />
            </button>
          </div>

          <div className="space-y-2 text-gray-700 mt-4">
            <p><span className="font-medium text-blue-700"><FontAwesomeIcon icon={faLocationDot}/> Ernakulam</span></p>
            <p><span className="font-medium">Job Type:</span> Full Time</p>
            <p><span className="font-medium">Salary:</span> 20000-40000</p>
            <p><span className="font-medium">Qualification:</span> MBA</p>
            <p><span className="font-medium">Experience:</span> 1 year</p>
          </div>

          <div className="mt-4 text-gray-600 leading-relaxed">
            <p>
              <span className="font-medium">Description:</span> Lorem ipsum is
              simply dummy text of the printing and typesetting industry...
            </p>
          </div>

        </div>
      </div>
    )}

    {/* ====================== APPLICANTS TABLE ======================= */}
    {applicantStatus && (
      <div className="overflow-x-auto mt-10">

        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-blue-900 text-white">
              {["Sl", "Job Title", "Name", "Qualification", "Email", "Phone", "Cover Letter", "Resume"].map((head, i) => (
                <th key={i} className="px-4 py-2 border border-gray-300 whitespace-nowrap">{head}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="px-4 py-2 border border-gray-300">1</td>
              <td className="px-4 py-2 border border-gray-300">Job Title</td>
              <td className="px-4 py-2 border border-gray-300">Full Name</td>
              <td className="px-4 py-2 border border-gray-300">Qualification</td>
              <td className="px-4 py-2 border border-gray-300">email@example.com</td>
              <td className="px-4 py-2 border border-gray-300">9999999999</td>
              <td className="px-4 py-2 border border-gray-300">Cover letter text</td>
              <td className="px-4 py-2 border border-gray-300">
                <Link to="/resume" className="text-blue-700 underline">
                  View
                </Link>
              </td>
            </tr>
          </tbody>
        </table>

      </div>
    )}

  </div>
</div>

<Footer />

    </>
  )
}

export default AdminCareers