import React, { createContext, useEffect, useState } from 'react'
// eslint-disable-next-line react-refresh/only-export-components
export let BlogContext = createContext()
function BlogsContext({ children }) {
    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        async function getBlogs() {
            const res = await fetch('Blogs.json')
            const data = await res.json()
            setBlogs(data)
        }
        getBlogs()
    }, [])
    return (
        <div>
            <BlogContext.Provider value={[blogs]}>
                {children}
            </BlogContext.Provider>
        </div>
    )
}

export default BlogsContext
