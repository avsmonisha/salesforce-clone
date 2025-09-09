import React from 'react'

const Section3 = () => {
  return (
   <div className="px-6 md:px-10 mt-24">
  <div className="h-[400px] w-full max-w-[1200px] mx-auto bg-[url('./t4.webp')] bg-cover bg-bottom bg-no-repeat shadow-lg shadow-black/30 rounded-[12px] flex flex-col items-center justify-center text-center p-6">
    <p className="text-2xl md:text-4xl text-[#032D60] font-bold leading-tight">
      Questions? We’ll put you on the
    </p>
    <p className="text-2xl md:text-4xl text-[#032D60] font-bold leading-tight">
      right path
    </p>

    <p className="text-[17px] mt-6">
      Ask about Salesforce products, pricing, implementation, or anything else
    </p>
    <p className="text-[17px]">
      Our highly trained reps are standing by, ready to help.
    </p>

    {/* Button and link side by side */}
    <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
      <button className="text-base font-medium bg-blue-500 h-12 px-9 text-white border-2 border-blue-400 hover:border-blue-900 hover:bg-blue-900 rounded transition">
        Contact us
      </button>
      <p className="text-[#032D60] underline hover:no-underline cursor-pointer text-[15px] font-medium">
        Edition and Pricing
      </p>
    </div>
  </div>
</div>

  )
}

export default Section3