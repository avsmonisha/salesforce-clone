import React from 'react'

const Header = () => {
  return (
    <div className='mt-60 sm:mt-60 md:mt-10 lg:mt-10'>
    <div className="bg-[url('./b2.webp')] bg-contain bg-no-repeat bg-bottom lg:h-[965px] md:h-[1300px]  ">
  <div className=" h-[965px] px-4 sm:px-6  md:px-12 py-12">

    {/* Header */}
    <div className="border-2 border-white max-w-6xl mx-auto h-auto flex items-center justify-center mb-10 px-4">
      <p className="font-bold text-2xl sm:text-3xl md:text-4xl text-center text-[#032D60] leading-tight">
        Learn what Salesforce products can do for you.
      </p>
    </div>

    {/* Cards Grid */}
    <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">

      {/* Card 1 */}
      <div className="bg-[url('./b3.webp')] bg-contain bg-no-repeat h-[380px] sm:h-[400px] rounded-[22px] shadow shadow-lg shadow-black/30 p-5">
        <h2 className="font-bold text-[#032D60] mt-47 text-lg sm:text-xl">Small Business</h2>
        <p className="text-sm sm:text-base mt-4">
          Sales, service, and email outreach tools in a single app.
        </p>
        <h3 className="mt-6 underline font-medium text-[#032D60] hover:no-underline cursor-pointer hover:text-blue-500">
          Learn more
        </h3>
      </div>

      {/* Card 2 */}
      <div className="bg-[url('./b4.webp')] bg-contain bg-no-repeat h-[380px] sm:h-[400px] rounded-[22px] shadow shadow-lg shadow-black/30 p-5">
        <h2 className="font-bold text-[#032D60] mt-47 text-lg sm:text-xl">Sales Cloud</h2>
        <p className="text-sm sm:text-base mt-4">
          Close more deals and speed up growth with the #1 CRM.
        </p>
        <h3 className="mt-11 underline font-medium text-[#032D60] hover:no-underline cursor-pointer hover:text-blue-500">
          Learn more
        </h3>
      </div>

      {/* Card 3 */}
      <div className="bg-[url('./b6.jpg')] bg-contain bg-no-repeat h-[380px] sm:h-[400px] rounded-[22px] shadow shadow-lg shadow-black/30 p-5">
        <h2 className="font-bold text-[#032D60] mt-47 text-lg sm:text-xl">Service Cloud</h2>
        <p className="text-sm sm:text-base mt-4">
          Make customers happy faster and build loyalty with Service Cloud.
        </p>
        <h3 className="mt-4 underline font-medium text-[#032D60] hover:no-underline cursor-pointer hover:text-blue-500">
          Learn more
        </h3>
      </div>

      {/* Card 4 */}
      <div className="bg-[url('./b5.webp')] bg-contain bg-no-repeat h-[380px] sm:h-[400px] rounded-[22px] shadow shadow-lg shadow-black/30 p-5">
        <h2 className="font-bold text-[#032D60] mt-47 text-lg sm:text-xl">Marketing Cloud</h2>
        <p className="text-sm sm:text-base mt-4">
          Build customer relationships for life with data-first digital marketing.
        </p>
        <h3 className="mt-4 underline font-medium text-[#032D60] hover:no-underline cursor-pointer hover:text-blue-500">
          Learn more
        </h3>
      </div>
    </div>

    {/* Button */}
    <div className="flex justify-center mt-30">
      <button className="border-2 border-blue-500 text-blue-500 font-medium px-11 py-3 rounded-sm hover:bg-blue-100 text-sm sm:text-base">
        View all products
      </button>
    </div>
  </div>
</div>
</div>

  )
}

export default Header