import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelopeOpenText, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'

const Contact = () => {
  return (
    <>
   <Header />

<div className="max-w-4xl mx-auto mt-12 px-4 py-5">
  {/* Heading */}
  <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">Contacts</h2>
  <p className="text-sm text-gray-600 text-center mb-8">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ratione, officiis delectus consequuntur, dicta 
    eligendi magni omnis architecto voluptas culpa praesentium ipsum assumenda quae dolor, nihil rerum fugit 
    expedita corrupti. Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio maiores fugiat, modi vel 
    accusantium magnam earum autem aliquam eius odit consequuntur earum, itaque nulla labore veritatis quis aut atque!
  </p>

  {/* Contact Info */}
  <div className="flex justify-center gap-12 mb-12 flex-wrap text-gray-800">
    <div className="flex items-center gap-3">
      <span className="bg-gray-200 text-gray-800 rounded-full p-3">
        <FontAwesomeIcon icon={faLocationDot} />
      </span>
      <span>
        123 Main Street, Apt 4B,<br />
        Anytown, CA 91234
      </span>
    </div>
    <div className="flex items-center gap-3">
      <span className="bg-gray-200 text-gray-800 rounded-full p-3">
        <FontAwesomeIcon icon={faPhone} />
      </span>
      <span>+91 9874561230</span>
    </div>
    <div className="flex items-center gap-3">
      <span className="bg-gray-200 text-gray-800 rounded-full p-3">
        <FontAwesomeIcon icon={faEnvelopeOpenText} />
      </span>
      <span>Bookstorer@gmail.com</span>
    </div>
  </div>

  {/* Contact Form + Map */}
  <div className="flex flex-col md:flex-row gap-8">
    
    {/* Form */}
    <div className="flex-1 bg-gray-100 rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-semibold mb-4 text-center text-gray-900">Send a Message</h3>
      <form className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Name"
          className="border bg-white border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Email ID"
          className="border bg-white border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Message"
          rows="4"
          className="border bg-white border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-gray-800 text-white rounded py-2 mt-3 hover:bg-gray-700 flex items-center justify-center gap-2"
        >
          Send
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </form>
    </div>

    {/* Map */}
    <div className="flex-1 rounded-lg overflow-hidden shadow-md">
      <iframe
        src="https://www.openstreetmap.org/export/embed.html?bbox=76.206%2C9.970%2C76.300%2C10.020&layer=mapnik"
        title="Map"
        className="w-full h-60 min-h-[240px] border-2 border-gray-200 rounded"
      />
    </div>
  </div>
</div>

<Footer />

    </>
  )
}

export default Contact