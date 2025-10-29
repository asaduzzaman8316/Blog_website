import React, { useContext, useEffect, useState } from 'react'
import CategoryBlog from './CategoryBlog'
import { CategoryId } from '../context/CategoryContext'

function Category() {
    const [categors, setCategors] = useState([])
    // useContext(CategoryId) provides [categoryId, setCategoryId]
    // we only need the setter here, so skip the first element
    const [, setCategoryId] = useContext(CategoryId)
    useEffect(() => {
        async function getData() {
            const res = await fetch('Category.json')
            const data = await res.json();
            setCategors(data)
        }
        getData();
    }, [])
    return (
        <div className=' min-h-screen'>
            <div className='flex flex-wrap justify-between gap-5 mb-10 cursor-pointer'>
                {categors.map(item => (
                    <p key={item.id}
                        onClick={() => (setCategoryId(item.id))}
                        className='px-8 py-2 bg-gray-100 rounded-md'>{item.name}</p>
                ))}
            </div>
            <CategoryBlog />
        </div>
    )
}

export default Category
