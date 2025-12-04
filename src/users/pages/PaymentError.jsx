import React from 'react'

const PaymentError = () => {
  return (
   <>
   
   <div className='container my-10'>
    <div className='md:grid grid-cols-2 px-20 justify-center items-center flex-col'>
    <div>
        <h1 className='md:text-4xl text-red-500'>Sorry | Your payment is unsuccessfull!!</h1>
        <p>We Apologixe for the inconvience caused and appreciate your valuable time !!!</p>
       <Link to={"/all-books"}>  {" "}
       <button className='bg-red-600 px-4 py-3 text-white my-5'><FontAwesomeIcon icon={faBackward} />Explore More Books!!!</button>
       </Link>
    </div>
    </div>
   </div>
   </>
  )
}

export default PaymentError