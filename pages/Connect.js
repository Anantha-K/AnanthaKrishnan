import React from 'react'
 
export default function About() {
    return (
        <>

         <div className='flex flex-col-reverse sm:flex-row  justify-around   py-5 mt-3 mb-5 h-[50%]' id='About'>
             <div className='sm:w-1/2 sm:h-96 item-center align-middle justify-center flex h-[50%] w-full'>
             <div className="w-1/2 sm:w-1/2 px-4">
                <img src="https://www.creative-tim.com/learning-lab/tailwind-starter-kit/img/team-2-800x800.jpg" alt="..." class="shadow rounded-full max-w-full h-auto align-middle border-none mt-5 md:w-46 md:m-0" />

            </div>
 
             </div>
             <div className='sm:w-1/2 w-full flex-col text-center  h-[50%] sm:h-96 '>
                 <h1 className='text-3xl font-bold mt-10'>Let's Connect</h1>
                 <button className=''>Contact me</button>
            
 
             </div>
           
           
           
         </div>






        </>
    )
}
