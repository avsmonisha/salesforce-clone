import React from 'react'

const Section1 = () => {
  return (
   <div className="px-6 md:px-20 mt-20">
  <p className="text-2xl md:text-4xl text-[#032D60] font-bold leading-tight text-center mb-10">
    How can we help grow your business?
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 place-items-center">
    {[
      { img: './b17.webp', text: 'Sell faster' },
      { img: './b18.webp', text: 'Close more deals' },
      { img: './b19.webp', text: 'Scale service' },
      { img: './b20.webp', text: 'Build customer relationships' },
    ].map((item, index) => (
      <div key={index} className="flex flex-col items-center text-center w-[238px]">
        <img src={item.img} alt={item.text} className="h-[238px] w-[238px] object-cover" />
        <p className="mt-5 underline font-medium text-sm hover:no-underline hover:text-blue-600 transition">
          {item.text}
        </p>
      </div>
    ))}
  </div>
</div>


  )
}

export default Section1