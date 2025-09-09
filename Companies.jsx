import React from 'react'

const Companies = () => {
  return (
    <div className='mt-250 lg:mt-10 sm:mt-250 md:mt-10'>
    <div className="px-4 py-10 lg:mt-10 sm:mt-10 ">
  {/* Headline */}
  <h2 className="lg:mt-10 text-3xl sm:text-4xl md:text-5xl text-[#032D60] font-bold text-center">
    We bring companies and customers<br className="hidden sm:block" /> together
  </h2>

  {/* Description */}
  <div className="mt-8 space-y-2 text-base sm:text-lg text-center text-gray-700">
    <p>Salesforce is the world’s most trusted customer relationship management (CRM).</p>
    <p>We help your marketing, sales, commerce, service and IT teams work as one</p>
    <p>from anywhere — so you can keep your customers happy everywhere.</p>
  </div>

  {/* CTA Buttons */}
  <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-5">
    <button
      className="text-base font-medium bg-blue-500 h-12 w-48 text-white border-2 border-blue-400 hover:border-blue-900 hover:bg-blue-900 rounded transition"
      aria-label="Start your free Salesforce trial"
    >
      Start free trial
    </button>
    <button
      className="text-base font-medium text-blue-500 bg-white h-12 w-48 border-2 border-blue-400 rounded hover:bg-blue-100 hover:text-black hover:border-black transition"
      aria-label="Watch a demo of Salesforce"
    >
      Watch demo
    </button>
  </div>

  {/* Trailhead Section */}
  <h3 className="mt-16 text-3xl sm:text-4xl md:text-5xl text-[#032D60] font-bold text-center">
    Learn valuable skills for free, with Trailhead.
  </h3>
  <div className="mt-8 space-y-2 text-base sm:text-lg text-center text-gray-700">
    <p>Follow guided learning paths and get hands-on to learn Salesforce, digital, and soft</p>
    <p>skills from anywhere.</p>
  </div>
</div>
</div>

  )
}

export default Companies