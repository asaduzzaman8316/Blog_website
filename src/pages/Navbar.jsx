import React from 'react'
import { PiTelegramLogoLight } from 'react-icons/pi'

function Navbar() {
    const menu = ["Home", "Success Story", "About", "Blog", 'Contact']
    return (
        <div className='flex justify-between items-center  container mx-auto px-12 py-5 border border-gray-300 shadow-lg'>
            <h1 className='text-2xl font-semibold'>Blogger</h1>
            <div className='flex gap-5'>
                {menu.map((item, idx) => (
                    <p key={idx} className='text-lg font-medium cursor-pointer text-gray-500'>{item}</p>
                ))}
                <button className='flex items-center gap-2 bg-[#FB5875] px-4 py-1 rounded-md text-white active:scale-95 duration-150 cursor-pointer'> <PiTelegramLogoLight />Join Now</button>
            </div>
        </div>
    )
}

export default Navbar
