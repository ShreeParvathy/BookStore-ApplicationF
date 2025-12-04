import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSideBar from '../components/AdminSideBar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faUsers } from '@fortawesome/free-solid-svg-icons'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const AdminHome = () => {

  const data = [
    {
      name: 'Page A',
      uv: 4000,
      pv: 2400,
    },
    {
      name: 'Page B',
      uv: 3000,
      pv: 1398,
    },
    {
      name: 'Page C',
      uv: 2000,
      pv: 9800,
    },
    {
      name: 'Page D',
      uv: 2780,
      pv: 3908,
    },
    {
      name: 'Page E',
      uv: 1890,
      pv: 4800,
    },
    {
      name: 'Page F',
      uv: 2390,
      pv: 3800,
    },
    {
      name: 'Page G',
      uv: 3490,
      pv: 4300,
    },
  ];

  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
    { name: 'Group E', value: 278 },
    { name: 'Group F', value: 189 },
  ];

  const data02 = [
    { name: 'Group A', value: 2400 },
    { name: 'Group B', value: 4567 },
    { name: 'Group C', value: 1398 },
    { name: 'Group D', value: 9800 },
    { name: 'Group E', value: 3908 },
    { name: 'Group F', value: 4800 },
  ];


  return (
    <>
     <AdminHeader />

<div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] min-h-screen">
  {/* Sidebar */}
  <div className="bg-blue-100 flex flex-col items-center py-6">
    <AdminSideBar />
  </div>

  {/* Main Content */}
  <div className="p-6">

    {/* Top Stats Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      <div className="bg-blue-600 rounded-xl text-white shadow p-6 flex flex-col justify-center">
        <h1 className="text-center font-semibold text-lg flex items-center gap-2 justify-center">
          <FontAwesomeIcon icon={faBook} className="text-3xl" />
          Total Books
        </h1>
        <h3 className="text-center text-4xl font-bold mt-2">100+</h3>
      </div>

      <div className="bg-green-700 rounded-xl text-white shadow p-6 flex flex-col justify-center">
        <h1 className="text-center font-semibold text-lg flex items-center gap-2 justify-center">
          <FontAwesomeIcon icon={faUsers} className="text-3xl" />
          Total Users
        </h1>
        <h3 className="text-center text-4xl font-bold mt-2">100+</h3>
      </div>

      <div className="bg-amber-500 rounded-xl text-white shadow p-6 flex flex-col justify-center">
        <h1 className="text-center font-semibold text-lg flex items-center gap-2 justify-center">
          <FontAwesomeIcon icon={faBook} className="text-3xl" />
          Total Employees
        </h1>
        <h3 className="text-center text-4xl font-bold mt-2">100+</h3>
      </div>

    </div>

    {/* Charts Section */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">

      {/* Bar Chart */}
      <div className="w-full h-80 bg-white p-4 rounded-xl shadow border border-gray-200">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="pv" fill="#8884d8" />
            <Bar dataKey="uv" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="w-full h-80 bg-white p-4 rounded-xl shadow border border-gray-200">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data01}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius="50%"
              fill="#8884d8"
            />
            <Pie
              data={data02}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="80%"
              fill="#82ca9d"
              label
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>

  </div>
</div>

<Footer />

    </>
  )
}

export default AdminHome