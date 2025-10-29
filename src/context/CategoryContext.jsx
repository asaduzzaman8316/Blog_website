import React, { createContext, useState } from 'react'
// eslint-disable-next-line react-refresh/only-export-components
export const CategoryId = createContext();
function CategoryContext({ children }) {
    const [categoryId, setCategoryId] = useState(0);
    return (
        <div>
            <CategoryId.Provider value={[categoryId, setCategoryId]}>
                {children}
            </CategoryId.Provider>
        </div>
    )
}

export default CategoryContext
