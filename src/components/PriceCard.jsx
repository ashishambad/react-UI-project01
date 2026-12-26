import React from 'react'
import {pricingPlans} from '../data/data'
import { CircleCheck } from 'lucide-react'

const PriceCard = () => {
  return (
    <>
    <div className='flex justify-around px-20'>
      {pricingPlans.map((element,id)=>(
        <div className=' m-5 rounded-3xl w-100 h-90 flex flex-col p-8 border border-purple-2 '>
        <h1 className='text-4xl font-semibold '>{element.name}</h1>
        <p className='text-gray-700 text-xl pb-3'>Great for personal use</p>
        <p className='text-4xl font-bold pb-2'>$0 <span className='text-gray-600 text-xl -mt-5'>/month</span></p>
        <p className='border border-gray-500 '></p>
        <div>

        <p className='text-gray-600 flex pb-2 gap-2 pt-2'> <CircleCheck className='fill-purple-800 text-white'/> Basic features</p>
        <p className='text-gray-600 flex pb-2 gap-2'><CircleCheck className='fill-purple-800 text-white'/> 1 project</p>
        <p className='text-gray-600 flex pb-2 gap-2'><CircleCheck className='fill-purple-800 text-white'/> Community support</p>
        </div>
        <button className='rounded-xl p-3  pb-2 border border-purple-700 text-purple-700 font-semibold'>Get Started</button>
      </div>
      ))}




      
    </div>
    </>
  )
}

export default PriceCard