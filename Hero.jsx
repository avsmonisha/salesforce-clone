import React from 'react'

const Hero = () => {
  return (
    <div className="bg-[url('./b1.webp')] h-[600px] bg-contain bg-no-repeat">
  <div>
    <h1 className="font-bold pt-28 text-6xl text-[#032D60] w-[300px] md:pl-10 md:w-[700px] lg:pl-40">
      Try Salesforce Starter Suite for free.
    </h1>
    <h2 className="mt-10  w-[290px] text-2xl md:pl-10 md:w-[750px] lg:pl-40 lg:w-[500px]">
      Unite marketing, sales, and service in a single app. Try Salesforce Starter Suite today.
      There's nothing to install. No credit card required.
    </h2>
  </div>

  <div className="flex flex-col md:flex-row items-center ml-10 md:ml-40 mt-20 space-y-4 md:space-y-0 md:space-x-6">
    <button className="text-[18px] font-medium bg-blue-500 h-12 w-[190px] text-white border-2 border-blue-400 hover:border-blue-900 hover:bg-blue-900">
      Start free trial
    </button>
    <button className="text-[18px] font-medium text-blue-400 bg-white h-12 w-[190px] border-2 border-blue-400 rounded hover:bg-blue-100 hover:text-black hover:border-black transition duration-500">
      Watch demo
    </button>
  </div>
</div>


  )
}

export default Hero