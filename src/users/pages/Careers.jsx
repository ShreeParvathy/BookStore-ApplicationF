import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare, faLocationDot, faXmark } from '@fortawesome/free-solid-svg-icons'

const Careers = () => {
    const [modal, setModalStatus] = useState(false)
    return (
        <>
            <Header />
            <div>
                <div className='text-center p-5 space-y-2'>
                    <h1 className='text-3xl font-semibold'>Careers</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum, fugiat. Ea, inventore alias! Odit laborum a consequatur voluptatum temporibus, incidunt alias illo recusandae rem exercitationem voluptas mollitia maiores voluptate labore! Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae deserunt natus amet odit, similique dolores? Nihil possimus ipsam tenetur labore repellat molestias dignissimos sunt libero blanditiis, non optio eos molestiae.</p>
                </div>
                <div className='p-2 px-10'>
                    <h2>Current Openings</h2>
                    <div className='flex my-8  w-full justify-center items-center'>
                        <input type="text" placeholder='Job Title' className='border border-gray-200 p-2 w-1/4' />
                        <button className='bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white '>Search</button>
                    </div>
                </div>
                <div className='bg-white shadow-lg rounded-lg p-6 border border-gray-200 relative flex-col'>
                    <h2 className='text-lg border-b border-gray-200  pb-3 mb-4'>Job Title</h2>
                    <button className=' absolute top-6 right-6   bg-blue-500 text-white px-4 py-2  rounded-lg flex items-center gap-2 hover:bg-blue-700 transition'>Apply<FontAwesomeIcon icon={faArrowUpRightFromSquare} onClick={() => setModalStatus(true)} /></button>
                    {/* modal */}
                    {modal &&
                        <div className='relative z-10' aria-labelledby='modal-title' role='dialog' aria-modal="true">
                            <div className='fixed inset-0 bg-gray-500/75 transition-opacity' aria-hidden="true">
                            </div>
                            <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
                                <div className='flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0'>
                                    <div className='relative transform overflow-hidden rounded-lg  bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg'>
                                        {/* title */}
                                        <div className='bg-gray-900 p-4 flex sm:px-6 justify-between '>
                                            <h1 className='text-white text-2xl'>Application Form</h1>
                                            <FontAwesomeIcon icon={faXmark} className='text-white fa-2x' onClick={() => setModalStatus(false)} />
                                        </div>
                                        {/* body */}
                                        <div className='bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4'>
                                            <div className='grid grid-cols-2'>
                                                <div className='p-3'>
                                                    <div className='mb-3'>
                                                        <input type="text" placeholder='Full Name' className='p-2 border border-gray-400 placeholder-gray-500 w-full' />
                                                    </div>
                                                    <div className='mb-3'>
                                                        <input type="text" placeholder='Email' className='p-2 border border-gray-400 placeholder-gray-500 w-full' />
                                                    </div>

                                                </div>
                                                <div className='p-3'>
                                                    <div className='mb-3'>
                                                        <input type="text" placeholder='Qualification' className='p-2 border border-gray-400 placeholder-gray-500 w-full' />
                                                    </div>
                                                    <div className='mb-3'>
                                                        <input type="text" placeholder='Phone' className='p-2 border border-gray-400 placeholder-gray-500 w-full' />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='mb-3  px-3 w-full'>
                                                <textarea placeholder='Coverletter' className='p-2 border border-gray-400 placeholder-gray-400 w-full'></textarea>
                                            </div>
                                             <div className='mb-3  px-3 w-full'>
                                                <p className='text-gray-400'>Resume</p>
                                                <textarea placeholder='Coverletter' className='p-2 border border-gray-400 placeholder-gray-400 w-full'></textarea></div>
                                                <div>
                                                    <button type='button' className='inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-white sm:ml-3 sm:w-auto hover:text-black hover:border hover:border-gray-300 '>Submit</button>
                                                    <button type='button' className=' mt-3 inline-flex w-full justify-center rounded-md bg-orange-600 px-3 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 sm:mt-0 sm:w-auto hover:text-black '>Reset</button>
                                                </div>



                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                    }



                    <div className='space-y-2 text-sm'>
                        <p><FontAwesomeIcon icon={faLocationDot} className='text-blue-500' />location</p>
                        <p >Job Type:<span>Senior Level</span></p>
                        <p >Salary:<span>10 Lakhs</span></p>
                        <p >Qualification:<span>M-tech/B-tech/BCA/MCA</span> </p>
                        <p >Experience:<span>5-7</span></p>
                        <p className='pt-2'>Description:<span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, nostrum aut laboriosam earum architecto dicta iure omnis eius molestias velit similique error soluta minima? Officiis suscipit quo veritatis voluptatum reiciendis Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam necessitatibus autem iusto eaque tenetur dolorum esse? Adipisci repudiandae quia error corporis dolorem voluptatem similique, nihil reprehenderit. Ducimus maiores nihil delectus.</span></p>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Careers