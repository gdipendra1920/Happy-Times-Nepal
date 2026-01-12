import React from 'react'
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram  } from "react-icons/io";
import { IoLogoTiktok } from "react-icons/io5";
import { IoCall } from "react-icons/io5";


const Topbar = () => {
  return (
    <div className="bg-rabbit-red text-white">
      <div className='container mx-auto flex justify-between items-center py-3 px-4'>
        <div className='hidden md:flex items-center space-x-4'>
          <a href='#' className='hover:text-gray-300'>
            <TbBrandMeta className="h-5 w-5" /> 
          </a>
          <a href='#' className='hover:text-gray-300'>
            <IoLogoInstagram className="h-5 w-5" /> 
          </a>
          <a href="#" className="hover:text-gray-300">
            <IoLogoTiktok className="h-4 w-4" />
          </a>
        </div>
        <div className='text-sm text-center flex-grow'>
          <span>तपाईंको खुशी हाम्रो खुशी हो।</span>
        </div>
        <div className='text-sm hidden md:flex items-center gap-1'>
          <IoCall className="h-4 w-4" />
          <a href='tel:+9779840497884' className='hover:text-gray-300'>
          +977 9840497884
          </a>  
        </div>
      </div>
    </div>
  )
}

export default Topbar;

