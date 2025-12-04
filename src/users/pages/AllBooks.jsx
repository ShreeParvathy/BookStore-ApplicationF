import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { allBookApi } from '../../services/allApi'
import { Link } from 'react-router-dom'
import { searchKeyContext } from '../../context/ContextShare'


const AllBooks = () => {

  const [token, setToken] = useState("");
  const [allBooks, setAllBooks] = useState([]);
  const[tempAllBooks,setTempAllBooks]=useState([]);

  const{searchKey,setSearchKey}=useContext(searchKeyContext)
  console.log(searchKey);
  

  const getAllBooks = async (searchKey,tok) => {
    const reqHeader = {
      Authorization: `Bearer ${tok}`
    }
    console.log(reqHeader);

    const result = await allBookApi(searchKey,reqHeader)
    console.log(result);
    if (result.status == 200) {
      setAllBooks(result.data);
      setTempAllBooks(result.data);
    }
  };
  console.log(allBooks);

  const filter=(data)=>{
    if(data=="no-filter"){
      setAllBooks(tempAllBooks)
    }else{
      setAllBooks(tempAllBooks.filter((item)=>item.category.toLowerCase()==data.toLowerCase()))
    }
  }
  
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token1 = sessionStorage.getItem("token")
      setToken(token1)
      getAllBooks(searchKey,token1)
    }
  },[searchKey])

  return (
    <>
  <Header />

{token && (
  <div className='mb-5'>
    {/* Collections Heading */}
    <div className='flex flex-col items-center'>
      <h3 className='mt-5 text-3xl font-medium text-gray-900'>Collections</h3>
      <div className='flex my-8 w-full justify-center'>
        <input
          value={searchKey}
          onChange={e => setSearchKey(e.target.value)}
          type="text"
          placeholder='Search by title'
          className='border border-gray-300 p-2 rounded w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
      </div>
    </div>

    {/* Filters + Books Grid */}
    <div className='md:grid grid-cols-[1fr_4fr] md:py-10 md:px-10 p-5 gap-6'>
      
      {/* Filters */}
      <div>
        <h1 className='text-2xl font-medium mb-4'>Filters</h1>
        <div className='space-y-2'>
          {["Fiction", "Novel", "Romance", "AutoBiography", "SelfHelp", "Politics", "Detective", "no-filter"].map(filterType => (
            <div key={filterType} className='flex items-center cursor-pointer' onClick={() => filter(filterType)}>
              <input type="radio" id={filterType} name='filter' className='mr-2' />
              <label htmlFor={filterType}>{filterType === "Fiction" ? "Literary Fiction" : filterType}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Books */}
      <div className='md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {allBooks?.length > 0 ? (
          allBooks?.map(item => (
            <div
              key={item?._id}
              hidden={item?.status === "pending" || item?.status === "sold"}
              className='bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition duration-300 flex flex-col'
            >
              <img
                src={item?.imageurl}
                alt={item?.title}
                className='w-full h-40 object-cover'
              />
              <div className='p-3 flex flex-col justify-between flex-grow text-center'>
                <p className='text-blue-500 text-sm truncate'>{item?.author}</p>
                <h3 className='text-gray-800 font-semibold truncate mt-1'>{item?.title}</h3>
                <Link to={`/view-book/${item?._id}`}>
                  <button className='mt-3 px-3 py-1 rounded bg-black text-white hover:bg-blue-500 transition'>
                    View Book
                  </button>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className='text-center col-span-full text-gray-500'>No Books</p>
        )}
      </div>
    </div>
  </div>
)}

{/* Not logged in */}
{!token && (
  <div className='grid grid-cols-3'>
    <div></div>
    <div className='flex justify-center items-center flex-col w-full'>
      <img src="https://i.pinimg.com/originals/eb/17/d0/eb17d0925c49ef13af6e84cdfeaad079.gif" alt="locked" className='w-48 mb-4'/>
      <p className='mt-3 text-2xl text-center'>
        Please{" "}
        <Link to={"/login"} className="text-red-500 underline">Login</Link>{" "}
        to Explore more...
      </p>
    </div>
    <div></div>
  </div>
)}

<Footer />

    </>
  )
}

export default AllBooks