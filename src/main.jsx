import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CategoryContext from './context/CategoryContext.jsx'
import BlogsContext from './context/BlogsContext.jsx'

createRoot(document.getElementById('root')).render(
  <BlogsContext>
    <CategoryContext>
      <App />
    </CategoryContext>
  </BlogsContext>
)
