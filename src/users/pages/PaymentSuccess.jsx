import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward } from '@fortawesome/free-solid-svg-icons'

const PaymentSuccess = () => {
  return (
   <>
   
   <Header/>

   <div className='container my-10'>
    <div className='md:grid grid-cols-2 px-20 justify-center items-center flex-col'>
    <div>
        <h1 className='md:text-4xl text-green-500'>Congratulations | Your payment is successfull!!</h1>
        <p>Thankyou for your Shopping  !!!</p>
       <Link to={"/all-books"}>  {" "}
       <button className='bg-green-600 px-4 py-3 text-white my-5'><FontAwesomeIcon icon={faBackward} />Explore More Books!!!</button>
       </Link>
    </div>
    <div className='flex justify-center items-center'>
        <img src="https://cdn.dribbble.com/userupload/23792794/file/still-c4b28fbdac31829308332b8c5e82701d.gif?resize=400x0" alt="Thanku" className='w-full' />
    </div>
    </div>
   </div>

   <Footer/>
   
   </>
  )
}

export default PaymentSuccess