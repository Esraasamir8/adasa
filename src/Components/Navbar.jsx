import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { routes } from '../Routes/routes'
import img1 from '/src/assets/logo-GdqARQRt.png'


export default function Navbar() {
  
  return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-black position-sticky" style={{ top: 0, zIndex: 1030 }}>
        <div className="container px-5 py-2">
          <div className='d-flex align-items-center'>
            <img  src={img1} alt="Logo" style={{ maxHeight: '50px' }} />
            <div className='me-2'>
              <div className='fs-5'>عدسة</div>
              <div style={{color :'#FA9F1E' , fontSize : '12px'}}>عالم التصوير الفوتوغرافي</div>
            </div>
          </div>
          <ul className="navbar-nav border border-dark rounded-pill p-2 ">
             {
              routes.map((route) => {
                return (
                  <>
                    <li className="nav-item px-2">
                      <NavLink className="nav-link " to = {route.path}> {route.routeName} </NavLink>
                    </li>
                  </>
                  )
                })
              }
          </ul>
          <div>
              <i className="fa-solid fa-magnifying-glass m-2 text-secondary"></i>
              <Link to = {'/blog'} className='btn rounded-pill px-4 py-2 text-white show-all' style={{backgroundColor :'#FF6900'}}> ابدأ القراءة </Link>
          </div>
        </div>
      </nav>




    )
  }






  

// {
//           routes.map((route) => {
//             return (
//               <>
//                 <li className="nav-link">
//                     <NavLink className="nav-link" to = {route.path}> {route.routeName} </NavLink>
//                 </li>
//               </>
//             )
//           })
//         }



{/* <li className="nav-item">
          <NavLink className="nav-link" aria-current="page" to = '/'>Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to = '/about'>About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to = '/services'>Services</NavLink>
        </li> */}