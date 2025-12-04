import { faFacebook, faInstagram, faLinkedin, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Footer = () => {
  return (
    <>
<div className="bg-amber-950 text-white px-10 py-14">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

    {/* ABOUT US */}
    <div>
      <h3 className="text-lg font-semibold mb-4">ABOUT US</h3>
      <p className="text-sm leading-6 text-gray-200">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos doloremque officiis aperiam fugiat
        aspernatur temporibus quibusdam porro error harum, tempore laudantium culpa omnis illo ut
        obcaecati fuga reprehenderit, labore quidem.
      </p>
    </div>

    {/* NEWSLETTER */}
    <div>
      <h3 className="text-lg font-semibold mb-4">NEWSLETTER</h3>
      <p className="text-sm mb-3 text-gray-200">Stay updated with our latest trends.</p>

      <div className="relative w-full max-w-xs">
        <input
          type="email"
          placeholder="Email ID"
          className="w-full py-2 px-4 rounded bg-white text-black placeholder-gray-500 outline-none"
        />
        <FontAwesomeIcon
          icon={faArrowRight}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-700 cursor-pointer"
        />
      </div>
    </div>

    {/* FOLLOW US */}
    <div>
      <h3 className="text-lg font-semibold mb-4">FOLLOW US</h3>
      <p className="text-sm text-gray-200">Let us be social</p>
      <div className="flex items-center gap-5 mt-4">
        <FontAwesomeIcon icon={faInstagram} size="lg" className="cursor-pointer hover:text-pink-500" />
        <FontAwesomeIcon icon={faXTwitter} size="lg" className="cursor-pointer hover:text-gray-300" />
        <FontAwesomeIcon icon={faFacebook} size="lg" className="cursor-pointer hover:text-blue-500" />
        <FontAwesomeIcon icon={faLinkedin} size="lg" className="cursor-pointer hover:text-blue-400" />
      </div>
    </div>
  </div>
</div>

{/* Footer Bottom */}
<div className="bg-amber-900 text-center text-sm py-3 text-white">
  © 2025 | Made with ❤ by <span className="text-yellow-300 font-semibold">Luminar Technolab</span>
</div>

    </>
  )
}

export default Footer