import React from 'react'

const Preloader = () => {
  return (
    <>
 <div className='w-full h-screen flex justify-center items-center'>
        <div className='md:grid grid-cols-3'>
 <div></div>
            <div className='flex justify-center items-center flex-col p-5 md:p-0 '>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcYBXunajAI5FMVx6C_Ua4zHi0TdJv16tjKg&s" alt="OOps..." />
                
            </div>
            <div></div>
        </div>

    </div>
    </>
  )
}

export default Preloader