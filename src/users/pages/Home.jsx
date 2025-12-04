import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookApi } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import { searchKeyContext } from '../../context/ContextShare'



const Home = () => {
  const [homeBooks, setHomeBooks] = useState([])
  const { searchKey, setSearchKey } = useContext(searchKeyContext)
  const navigate = useNavigate()


  const getAllBooks = async () => {
    const result = await homeBookApi()
    console.log(result);
    if (result.status == 200) {
      setHomeBooks(result.data)
    }

  }
  console.log(homeBooks);

  const handleSearch = () => {
    console.log("inside search");
    const token = sessionStorage.getItem("token")
    if (searchKey == "") {
      toast.info("please enter the title of any book!!!")
    } else if (!token) {
      toast.info("please login")
      setTimeout(() => {
        navigate("/login")
      },2500)
    } else if (searchKey && token) {
      navigate('/all-books')
    }else{
      toast.error("Something went wrong...!!!")
    }

  }

  useEffect(() => {
    setSearchKey("")
    getAllBooks()
  }, [])


  return (
    <>
      <Header />

{/* Hero Section */}
<header className="bg-gradient-to-r from-rose-900 to-pink-700 py-20">
  <div className="max-w-6xl mx-auto text-center px-4">
    <h1 className="text-5xl font-bold text-white mb-3">Wonderful Gifts</h1>
    <p className="text-white text-lg mb-8">Give your family and friends a book</p>

    <div className="flex justify-center max-w-xl mx-auto relative">
      {/* Search Input */}
      <input
        onChange={(e) => setSearchKey(e.target.value)}
        type="text"
        placeholder="Search Books"
        className="w-full py-3 px-6 rounded-full border-2 border-white bg-white/90 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
      />
      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-700 text-xl hover:text-blue-900"
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </button>
    </div>
  </div>
</header>


{/* New Arrivals */}
<section className="max-w-6xl mx-auto px-4 py-16">
  <h2 className="text-2xl font-semibold text-center mb-2">NEW ARRIVALS</h2>
  <h3 className="text-3xl font-bold text-center mb-8">Explore Our Latest Collection</h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {homeBooks?.length > 0 ? (
      homeBooks?.map((item) => (
        <div key={item?._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <img
            src={item?.imageurl}
            alt={item?.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-4 text-center">
            <p className="text-blue-700 font-medium">{item?.author}</p>
            <h3 className="font-semibold mt-1">{item?.title}</h3>
            <p className="mt-1 text-gray-700">${item?.dprice}</p>
            <Link to={`/view-book/${item?._id}`}>
              <button className="mt-3 px-4 py-2 bg-black text-white rounded-md hover:bg-blue-700 transition-colors">
                View Book
              </button>
            </Link>
          </div>
        </div>
      ))
    ) : (
      <p className="text-center col-span-full">Loading...</p>
    )}
  </div>

  <div className="text-center mt-8">
    <Link to="/all-books">
      <button className="px-6 py-3 bg-black text-white rounded-md hover:bg-white hover:text-black border border-black transition-colors">
        Explore More
      </button>
    </Link>
  </div>
</section>

{/* Featured Authors */}
<section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
  <div className="space-y-4">
    <h4 className="text-sm text-center font-semibold">FEATURED AUTHORS</h4>
    <h3 className="text-3xl font-bold text-center">Captivates with Every Word</h3>
    <p className="text-gray-700">
      Authors in a bookstore application are the visionaries behind the books that fill the shelves, each contributing their own unique voice, creativity, and perspective.
    </p>
    <p className="text-gray-700">
      Their work spans a wide array of genres, from thrilling mysteries and heartwarming romances to thought-provoking memoirs and insightful self-help books. Authors’ works become accessible to readers everywhere, offering a diverse and rich tapestry of voices.
    </p>
  </div>
  <div>
    <img
      src="https://literacyunlimited.ca/wp-content/uploads/2025/06/lucy-baum-montreal-photographer-under-the-cover-literacy-unlimited-8-e1748887850314.jpg"
      alt="Featured Author"
      className="w-full h-96 object-cover rounded-lg shadow-md"
    />
  </div>
</section>

{/* Testimonials */}
<section className="bg-gray-100 py-16">
  <div className="max-w-4xl mx-auto text-center space-y-4 px-4">
    <h4 className="text-xl font-semibold">TESTIMONIALS</h4>
    <h3 className="text-3xl font-bold">See What Others Are Saying</h3>
    <img
      src="https://st2.depositphotos.com/1037987/42002/i/450/depositphotos_420021494-stock-photo-portrait-female-owner-gift-store.jpg"
      alt="Customer"
      className="mx-auto w-36 h-36 rounded-full object-cover"
    />
    <p className="font-medium">Jane Doe</p>
    <p className="text-gray-700 max-w-2xl mx-auto">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae possimus in ratione exercitationem, ipsam nesciunt veniam incidunt excepturi placeat aliquid autem dolorum, quas illo voluptatum nobis dicta deleniti nulla mollitia.
    </p>
  </div>
</section>

<ToastContainer theme="colored" position="top-center" autoClose={2000} />

<Footer />

    </>
  )
}

export default Home