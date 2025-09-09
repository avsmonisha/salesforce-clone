import React from 'react'

const Container = () => {
  return (
    <div className="flex flex-col lg:flex-row  rounded-[15px] shadow-lg shadow-black/30 lg:ml-30 lg:h-[420px] lg:w-[1279px] lg:mt-23 md:ml-10 md:h-[600px] md:w-[740px] md:mt-40 p-6">
  {/* Text and Buttons Section */}
  <div className="flex flex-col justify-center flex-1 text-center lg:text-left">
    <h2 className="text-2xl md:text-4xl text-[#032D60] font-bold leading-tight">
      Try Salesforce for free. No credit card required, no software to install.
    </h2>

    <div className="flex flex-col sm:flex-row gap-4 mt-6 lg:mt-10 lg:items-start justify-center lg:justify-start">
      <button className="text-base font-medium bg-blue-500 h-12 px-6 text-white border-2 border-blue-400 hover:border-blue-900 hover:bg-blue-900 rounded transition">
        Start free trail
      </button>
      <button className="text-base font-medium text-blue-500 bg-white h-12 px-6 border-2 border-blue-400 rounded hover:bg-blue-100 hover:text-black hover:border-black transition">
        See pricing
      </button>
    </div>
  </div>

  {/* Image Section */}
  <div className="flex justify-center lg:justify-end flex-1 mt-6 lg:mt-0">
    <img src="./t2.webp" alt="Salesforce Promo" className="h-[300px] md:h-[400px] w-auto" />
  </div>
</div>


  )
}

export default Container