import React from 'react'

const Section2 = () => {
  return (
    <div className=" bg-[url('./t3.webp')] h-[890px] bg-contain bg-no-repeat bg-bottom">
        <p className='text-2xl md:text-4xl text-[#032D60] font-bold leading-tight text-center mb-1 mt-18' >Our technology helps people create better</p>
        <p className='text-2xl md:text-4xl text-[#032D60] font-bold leading-tight text-center '>jobs, lives, companies, and communities.</p>


       <div className="px-6 md:px-20 mt-20">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
    {/* Card 1 */}
    <div className="w-[280px]">
      <img
        src="./b21.webp"
        alt="Tech Discount"
        className="h-[250px] w-[280px] object-cover shadow-lg shadow-black/30"
      />
      <p className="text-[17px] mt-8 text-center">
        Technology given for free or discounted
      </p>
    </div>

    {/* Card 2 */}
    <div className="w-[280px]">
      <img
        src="./b22.webp"
        alt="Best Companies to Work For"
        className="h-[250px] w-[280px] object-cover shadow-lg shadow-black/30"
      />
      <p className="text-[17px] mt-8 text-center">
        Fortune 100 Best Companies to Work For 2024 (16 years in a row)
      </p>
    </div>

    {/* Card 3 */}
    <div className="w-[280px]">
      <img
        src="./b23.webp"
        alt="Most Admired Companies"
        className="h-[250px] w-[280px] object-cover shadow-lg shadow-black/30"
      />
      <p className="text-[17px] mt-8 text-center">
        Fortune World’s Most Admired Companies 2024
      </p>
    </div>
  </div>
</div>

    </div>
  )
}

export default Section2