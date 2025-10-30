import React, { useContext } from 'react'
import { BlogContext } from '../context/BlogsContext'
import { CategoryId } from '../context/CategoryContext'

function CategoryBlog() {
    const [blogs] = useContext(BlogContext)
    const [categoryId] = useContext(CategoryId)
    const filter_blog = blogs.filter(item => item.category_id === categoryId)
    return (
        <div className='space-y-6'>
            {filter_blog.map(item => (
                <div key={item.id} className='flex justify-between gap-4'>
                    <img className='w-[30%] h-40 object-cover  rounded-md' src={item.image} alt="" />
                    <div className='space-y-2 w-[70%]'>
                        <h1>{item.title}</h1>
                        <button className='px-2 bg-[#FB5875] text-white rounded-md'>Read Blog</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CategoryBlog
