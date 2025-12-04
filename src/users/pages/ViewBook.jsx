import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faEye, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Link, useParams } from 'react-router-dom'
import { makePaymentApi, viewBookApi } from '../../services/allApi'
import { serverURL } from '../../services/serverURL'
import { faCamera } from '@fortawesome/free-solid-svg-icons/faCamera'
import { loadStripe } from '@stripe/stripe-js';
import { toast, ToastContainer } from 'react-toastify'

const ViewBook = () => {
  const [modalStatus, setModalStatus] = useState(false)
  const [ViewBookDetails, setViewBookDetails] = useState({})
  const [token,setToken] = useState("")

  const { id } = useParams()
  console.log(id);

  const viewABook = async (id) => {
    const result = await viewBookApi(id)
    // console.log(result);
    if (result.status == 200) {
      setViewBookDetails(result.data)
    }

  }
  console.log(ViewBookDetails);

  const makePayment = async () => {
    console.log(ViewBookDetails);
    const stripe = await loadStripe('pk_test_51SaK2KCYsdH1MRqyNFLUVGkFbsVpm8V3k2K3bnr6XbAMQwptvsucI5eNm5NiW1vLugdsgbZlmFWxI5NbeJUkrhLk00w0upgxhz');
    const reqBody = {
      bookDetails: ViewBookDetails
    }
    const reqHeader = {
      "Authorization": `Bearer ${token}`,
    };
    const result = await makePaymentApi(reqBody,reqHeader)
    console.log(result);

    const checkOutUrl = result?.data?.url
    if(checkOutUrl){
      window.location.href = checkOutUrl
    }else{
      toast.error("Something Went Wrong")
    }
    
  }

  useEffect(() => {
    viewABook(id)
    if(sessionStorage.getItem("token")){
      const token = sessionStorage.getItem("token")
      setToken(token)
    }
  }, [])


  return (
    <>
      <Header />

      <div className="max-w-6xl mx-auto p-5 md:p-20">
        {/* Book Card */}
        <div className="shadow-lg rounded-lg overflow-hidden bg-white">
          {/* Top Icon */}
          <div className="flex justify-end p-4">
            <FontAwesomeIcon
              icon={faEye}
              className="text-gray-500 cursor-pointer hover:text-blue-700"
              onClick={() => setModalStatus(true)}
            />
          </div>

          {/* Book Details */}
          <div className="md:grid grid-cols-[1fr_2fr] gap-6 px-5 pb-5 md:px-10">
            {/* Book Image */}
            <div className="flex justify-center items-center">
              <img
                src={ViewBookDetails?.imageurl}
                alt="Book"
                className="w-full h-96 object-cover rounded-lg shadow"
              />
            </div>

            {/* Book Info */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-center">{ViewBookDetails?.title}</h1>
                <p className="text-blue-500 text-center mt-2">{ViewBookDetails?.author}</p>

                <div className="mt-6 md:flex md:justify-between md:gap-4 text-gray-700">
                  <p>Publisher: {ViewBookDetails?.publisher}</p>
                  <p>Language: {ViewBookDetails?.language}</p>
                  <p>Pages: {ViewBookDetails?.noofpages}</p>
                </div>

                <div className="mt-3 md:flex md:justify-between md:gap-4 text-gray-700">
                  <p>Seller: {ViewBookDetails?.userMail}</p>
                  <p>Price: ${ViewBookDetails?.price}</p>
                  <p>ISBN: {ViewBookDetails?.isbn}</p>
                </div>

                <p className="mt-6 text-gray-800 text-justify">{ViewBookDetails?.abstract}</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end gap-3">
                <Link to="/all-books">
                  <button className="px-4 py-2 bg-blue-800 text-white rounded hover:bg-white hover:text-blue-800 hover:border hover:border-blue-800 flex items-center gap-2">
                    <FontAwesomeIcon icon={faBackward} /> Back
                  </button>
                </Link>
                <button onClick={makePayment} className="px-4 py-2 bg-green-800 text-white rounded hover:bg-white hover:text-green-800 hover:border hover:border-green-800">
                  Buy ${ViewBookDetails?.dprice}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {modalStatus && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/75"
          onClick={() => setModalStatus(false)}
        >
          <div
            className="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gray-900 p-3 flex justify-between items-center text-white">
              <h3 className="font-semibold">Book Photos</h3>
              <FontAwesomeIcon
                icon={faXmark}
                className="cursor-pointer hover:text-red-500"
                onClick={() => setModalStatus(false)}
              />
            </div>
            <div className="p-5 flex flex-wrap justify-center gap-4">
              {ViewBookDetails?.uploadedImg?.map((item, index) => (
                <img
                  key={index}
                  src={`${serverURL}/upload/${item}`}
                  alt={`Upload ${index}`}
                  className="w-72 h-72 object-cover rounded shadow"
                />
              ))}
            </div>
          </div>
        </div>
      )}
            <ToastContainer theme='colored' position='top-center' autoClose={2000} />

    </>
  )
}

export default ViewBook
