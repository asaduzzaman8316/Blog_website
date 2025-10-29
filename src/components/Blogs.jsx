import React, { useContext } from 'react'
import { BlogContext } from '../context/BlogsContext'

function Blogs() {
    const [blogs] = useContext(BlogContext);
    return (
        <>
            {
                blogs.map(blog => (
                    <div key={blog.id} className='bg-gray-100 rounded-md'>
                        <div className='flex items-center justify-between gap-3 mb-7 w-full'>
                            <div className='w-[45%]'>
                                <img className='rounded-md' src={blog.image} alt="" />
                            </div>
                            <div className='w-[85%]'>
                                <div className='space-y-5'>
                                    <h1 className='text-2xl text-gray-800'>{blog.title}</h1>
                                    <div className='flex gap-5'>
                                        <p className='text-lg text-gray-500'>{blog.author}</p>
                                        <p className='text-lg text-gray-500'>{blog.date}</p>
                                    </div>
                                    <p className='text-lg text-gray-600'>{blog.short_description}</p>
                                </div >
                                <div className='flex items-center mt-5 gap-5 text-gray-400'>
                                    <p>Read Time {blog.read_time}Minutes</p>
                                    <p>Total Views {blog.views}</p>
                                    <div>
                                        {/* You can open the modal using document.getElementById('ID').showModal() method */}
                                        <button className="bg-[#FB5875] active:scale-95 text-white px-4 py-2 rounded-md" onClick={() => document.getElementById('my_modal_3').showModal()}>Read Blog</button>
                                        <dialog id="my_modal_3" className="modal">
                                            <div className="modal-box max-w-5xl">
                                                <form method="dialog">
                                                    {/* if there is a button in form, it will close the modal */}
                                                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                                </form>
                                                <div className=' rounded-md'>
                                                    <div className='flex items-center justify-between gap-3 mb-7 w-full'>
                                                        <div className='w-[45%]'>
                                                            <img className='rounded-md' src={blog.image} alt="" />
                                                        </div>
                                                        <div className='w-[85%]'>
                                                            <div className='space-y-5'>
                                                                <h1 className='text-2xl text-gray-100'>{blog.title}</h1>
                                                                <div className='flex gap-5'>
                                                                    <p className='text-lg text-gray-200'>{blog.author}</p>
                                                                    <p className='text-lg text-gray-200'>{blog.date}</p>
                                                                </div>
                                                                <p className='text-lg text-gray-300'>{blog.long_description}</p>
                                                            </div >
                                                            <div className='flex items-center mt-5 gap-5 text-gray-200'>
                                                                <p>Read Time {blog.read_time}Minutes</p>
                                                                <p>Total Views {blog.views}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </dialog>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default Blogs
