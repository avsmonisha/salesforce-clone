import React from 'react'

const Module = () => {
  return (
    <div>
   < div className="flex flex-col md:flex-row items-center justify-center gap-10 px-4 md:px-10 mt-10">
  {/* Card 1 */}
  <div className="h-[510px] w-full md:w-[400px] rounded-[20px] shadow-lg shadow-black/30">
    <img src="/b6.webp" className="mx-auto h-[120px] mt-10" />
    <button className="h-6 w-[72px] bg-blue-200 rounded-[30px] text-[13px] mt-10 ml-11">Module</button>
    <p className="mt-4 text-[27px] text-[#032D60] font-bold text-center">Salesforce Values: Quick</p>
    <p className="ml-11 text-[28px] text-[#032D60] font-bold">Look</p>
    <p className="text-[17px] ml-11 mt-4">Learn how Salesforce helps your business</p>
    <p className="text-[17px] ml-11">build stronger relationships with your</p>
    <p className="text-[17px] ml-11">customers.</p>
    <h2 className="underline text-[#032D60] text-[18px] mt-6 ml-11 hover:text-blue-500 hover:no-underline">Start learning</h2>
  </div>

  {/* Card 2 */}
  <div className="h-[510px] w-full md:w-[400px] rounded-[20px] shadow-lg shadow-black/30">
    <img src="/b7.webp" className="mx-auto h-[120px] mt-10" />
    <button className="h-6 w-[72px] bg-blue-200 rounded-[30px] text-[13px] mt-10 ml-11">Module</button>
    <p className="mt-4 text-[27px] text-[#032D60] font-bold text-center">Salesforce Values: Quick</p>
    <p className="ml-11 text-[28px] text-[#032D60] font-bold">Look</p>
    <p className="text-[17px] ml-11 mt-4">Learn how Salesforce helps your business</p>
    <p className="text-[17px] ml-11">build stronger relationships with your</p>
    <p className="text-[17px] ml-11">customers.</p>
    <h2 className="underline text-[#032D60] text-[18px] mt-6 ml-11 hover:text-blue-500 hover:no-underline">Start learning</h2>
  </div>

  {/* Card 3 */}
  <div className="h-[510px] w-full md:w-[400px] rounded-[20px] shadow-lg shadow-black/30">
    <img src="/b8.webp" className="mx-auto h-[120px] mt-10" />
    <button className="h-6 w-[72px] bg-blue-200 rounded-[30px] text-[13px] mt-10 ml-11">Module</button>
    <p className="mt-4 text-[27px] text-[#032D60] font-bold text-center">Salesforce Values: Quick</p>
    <p className="ml-11 text-[28px] text-[#032D60] font-bold">Look</p>
    <p className="text-[17px] ml-11 mt-4">Learn how Salesforce helps your business</p>
    <p className="text-[17px] ml-11">build stronger relationships with your</p>
    <p className="text-[17px] ml-11">customers.</p>
    <h2 className="underline text-[#032D60] text-[18px] mt-6 ml-11 hover:text-blue-500 hover:no-underline">Start learning</h2>
  </div>

</div>

{/*Button */}
<div className='flex item-center justify-center mt-22'>
<button className='text-base font-medium text-blue-500 bg-white h-12 w-48 border-2 border-blue-400 rounded hover:bg-blue-100 
  hover:text-black hover:border-black transition'>Learn for free</button>
</div>


  </div>
  )
}

export default Module