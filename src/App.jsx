import React, { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { Fragment } from 'react'

import Home from './Pages/home'
import About from './Pages/About'
import Blog from './Pages/Blog'
import Navbar from './Components/Navbar'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import Layout from './Layouts/Layout'
import NotFound from './Pages/NotFound'
import BlogDetails from './Pages/BlogDetails'



export default  function App() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  
  const router =  createBrowserRouter ([
  {path: '' , element: <Layout /> , children : [
    {path: 'home', element : <Navigate to={'/'} />},
    {index: true, element : <Home  posts={posts} />},
    {path : 'blog' , element :<Blog  posts={posts} filteredPosts={filteredPosts}
    setFilteredPosts={setFilteredPosts} />},
    {path : 'about' , element : <About />},
    {path: 'blogDetails/:id', element : <BlogDetails posts={posts}/>},
    {path : '*' , element :<NotFound />}
    ]
  }
]);
  
      useEffect(() => {
          fetch("/posts.json")
          .then((res) => res.json())
          .then((result) => {
              setPosts(result.posts);
              setFilteredPosts(result.posts);
          });
      }, []);

  return (
    <> 
      
      <RouterProvider router={router}/>
    </>
  )
}

