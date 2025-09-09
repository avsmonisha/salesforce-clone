import React from 'react'

const Brand = () => {
  return (
    <div className="h-[880px] bg-[url('./t1.webp')] bg-contain bg-no-repeat bg-bottom">
        <div>
            <p className="mt-16 text-2xl lg:text-5xl sm:text-2xl md:text-4xl text-[#032D60] font-bold text-center">Over 150,000 companies, both big and</p>
            <p className="mt-1 text-2xl  lg:text-5xl sm:text-2xl md:text-4xl text-[#032D60] font-bold text-center">small, are growing their business with</p>
            <p className="mt-1 text-2xl  lg:text-5xl sm:text-2xl md:text-4xl text-[#032D60] font-bold text-center">Salesforce.</p>

            <button className="lg:ml-165 mt-20 text-base font-medium text-blue-500 bg-white h-12 w-53 border-2 border-blue-400 rounded 
            hover:bg-blue-100 sm: ml-20 md: ml-75 hover:text-black hover:border-black transition">View all customers</button>

        </div>

        <div  className='flex item-center gap-5 lg:ml-30 mt-20 md:40 sm:ml-7 grid grid-cols-2 lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2'>
            <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30 '>
            <img src='./b9.webp'   className='h-15 mt-5 ml-3'/>
            </div>


            <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30'>
             <img src='./b10.webp'  className='h-15 mt-5  ml-3'/>  
            </div>


            <div className='h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30'>
             <img src='./b11.webp'  className='h-15 mt-5  ml-3'/> 
            </div>


            <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/40'>
                <img src='./b12.webp'  className='h-15 mt-5  ml-3'/>
                </div>


            <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30'>
                <img src='./b13.webp'  className='h-15 mt-5  ml-3'/>
                </div>


            <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30'>
                <img src='./b14.webp'  className='h-15 mt-5  ml-3'/>
                </div>
           </div>
           
           {/* brand row2*/ }

           <div className='flex item-center gap-5 lg:ml-130 mt-5 md:ml-50 sm:ml-0'>
            
             <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30'>
                <img src='./b15.webp'  className='h-15 mt-5  ml-3'/>
                </div>

             <div className=' h-25 w-50 rounded-[11px] shadow shadow-lg shadow-black/30'>
                <img src='./b16.webp'  className='h-15 mt-5  ml-3'/>
                </div>
        </div>
    </div>
  )
}

export default Brand  