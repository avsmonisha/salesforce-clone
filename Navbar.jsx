import React from 'react'
import { IoSearchSharp } from "react-icons/io5";
import { FaGlobe } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
const  navbar = () => {
  return (
   <div className='w-full  bg-white h-20 text-black '>
      <div className='h-20 w-20 flex item-center ml-10 '>
         <img src= "/s1.svg"/>


         <div className='text-black flex item-center justify-center gap-5 mt-6 ml-11 font-medium '>
        <h2 className='hover:text-blue-500 cursor-pointer'>Products</h2>
        <h2 className='hover:text-blue-500 cursor-pointer'>Industrie</h2>
        <h2 className='hover:text-blue-500 cursor-pointer'>Customers</h2>
        <h2 className='hover:text-blue-500 cursor-pointer'>Learning</h2>
        <h2 className='hover:text-blue-500 cursor-pointer'>Support</h2>
        <h2 className='hover:text-blue-500 cursor-pointer'>Company</h2>
        <h2 className='hover:text-blue-500 cursor-pointer'>Salesforce+ </h2>
      </div>


      <div className='ml-70  h-20 w-30  mt-4 flex item-center justify-center'>
        <pre>
        <p className='underline font-medium hover:text-blue-500 cursor-pointer'>Contact us</p>
        <p className='font-midium'>1800-420-7332</p>
        </pre>
      </div>

      <div className=' h-[50px] w-[130px] flex item-center justify-center  gap-6 mt-7 ml-10'>
       <IoSearchSharp />
       <FaGlobe />
        <FaUser /> 
      </div>

      <p className='font-medium mt-6'>Login</p>

      <button className='bg-green-700 text-white h-11 px-6 pt-2 rounded-[5px] flex item-center justify-center ml-10 mt-5 whitespace-nowrap hover:bg-gray-900 hover:text-white '>Try for free</button>
      
      </div>

      
      
    
    </div>
  )
}

export default  navbar
