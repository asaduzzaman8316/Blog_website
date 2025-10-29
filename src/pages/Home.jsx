import React from 'react'
import Header from './Header'
import Navbar from './Navbar'
import Blogs from '../components/Blogs'
import Category from '../components/Category'


function Home() {

    return (
        <div>
            <Header />
            <Navbar />
            <div className='grid grid-cols-12 gap-5 conatiner mx-auto px-12 mt-8'>
                <div className='col-span-8'>
                    <Blogs />
                </div>
                <div className='col-span-4 border p-2 border-gray-300 rounded-md'>
                    <Category />
                </div>
            </div>
        </div>
    )
}

export default Home
