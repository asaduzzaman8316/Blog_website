import React from 'react'
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaYoutube } from 'react-icons/fa'

function Header() {
    return (
        <div className='bg-linear-to-l to-violet-600 from-pink-500 text-white text-lg py-1 ' >
            <div className='container mx-auto px-12 flex justify-between'>
                <div className='flex gap-3 items-center'>
                    <FaFacebookF />
                    <FaYoutube />
                    <FaInstagram />
                    <FaTelegramPlane />
                </div>
                <div className='flex gap-5'>
                    <p>About Us</p>
                    <p>Contact Us</p>
                    <p>Success Story</p>
                </div>
            </div>
        </div>
    )
}

export default Header
