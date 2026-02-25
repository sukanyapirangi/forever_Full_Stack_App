import React from 'react'
import Title from '../components/Title'
import  { assets } from '../assets/frontend_assets/assets'
import Newsletterbox from '../components/NewsLetterBox';

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'Contact'} text2={'Us'} />
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-120' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-centeritems-start gap-6'>
          <p className='font-bold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'> 4756736 Bangolore  MG-road <br />near MG-ROAD metro Station</p>
          <p className='text-gray-500'>Tel:(415) 555-0132 <br />Emai:forever@gmail.com</p>
          <p className='font-semibold text-xl text-gray-600'> Careers at Forever</p>
          <p className='text-gray-500'>Learn More About our teams and job Openings.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
      <Newsletterbox/>
    </div>
  )
}

export default Contact
