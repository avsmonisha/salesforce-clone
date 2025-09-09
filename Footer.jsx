import React from 'react'
import { FaGlobe } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='h-25 w-full bg-[#032D60] text-white'>
            

            <div className='flex item-center'>
            <div> <p className='pt-4 pl-35 text-[20px] '><FaGlobe /></p></div>
             <div><p className='font-bold text-[20px] pt-3 pl-2'>   Worldwide</p></div>



             <div className='flex item-center justify-center gap-5 text-[13px] ml-10 mt-4'>
            
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Legal</p>
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Terms of Service</p>
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Privacy</p>
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Responsible Disclosure</p>
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Trust </p>
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Contact </p>
            <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'> Cookie Preferences</p>
              <p className=' text-white hover:text-blue-300 cursor-pointer hover:underline'>Your privacy choices</p>
             </div>

            </div>

            <div className='flex item-center  text-[14px] ml-78  mt-5'>
             <p >&copy; Copyright 2025 Salesforce, Inc.  </p>
             <p className='underline text-white hover:text-blue-300 cursor-pointer hover:no-underline'>All rights reserved.</p>
             <p> Various trademarks held by their respective owners.</p>
             </div>
    </div>
  )
}

export default Footer