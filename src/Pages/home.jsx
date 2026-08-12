import { useState } from "react"


import Navbar from "../Components/Navbar"

import { Link, useNavigate } from 'react-router-dom'

export default function Home({ posts }) {


    const navigate = useNavigate();


    return (
        <>
        <section>
            <div className="main-page text-center p-5">
            <div className="hello border rounded-pill text-white">مرحباً بك في عدسة</div>
            <h1 className="fw-bold text-white"> اكتشف  <span className="orangeword">فن</span> <br/> التصوير الفوتوغرافي
            </h1>
            <p className=" fs-4 m-4">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في <br />التصوير.</p>
            <div className="mb-5 ">
                <Link to = {'/blog'} className='btn ms-3 rounded-pill text-white fw-bold show-all px-5 py-3' style={{backgroundColor : '#FF6900'}}>استكشف المقالات <i class="fa-solid fa-arrow-left m-2"></i>
                </Link>
                <Link to = {'/about'} className='btn rounded-pill text-white fw-bold dark-button border border-dark px-5 py-3'> 
                <i class="fa-solid fa-circle-info m-2"></i>
                اعرف المزيد
                </Link>
            </div>
            <div className="row container-50  ">
                <div className="col border border-dark py-3 ms-4">
                        <i className="fa-solid fa-newspaper"></i>
                        <h3>+50</h3>
                        <p>مقالة</p>
                </div>
                <div className="col border border-dark py-3 ms-4">
                        <i className="fa-solid fa-users"></i>
                        <h3>+10ألف</h3>
                        <p>قارئ</p>
                </div>
                <div className="col border border-dark py-3 ms-4">
                        <i className="fa-solid fa-folder-open"></i>
                        <h3>4</h3>
                        <p>تصنيفات</p>
                </div>
                <div className="col border border-dark py-3 ms-4">
                        <i className="fa-solid fa-pen-nib"></i>
                        <h3>6</h3>
                        <p>كاتب</p>
                </div>
            </div>
        </div>
        </section>

        {/* cards */}
        <section className="container pb-5">
            <div className="p-3">
                <div className="hello border rounded-pill">مميز </div>
                <h2 className="text-white" style = {{fontSize: '60px' , fontWeight:'bold'}}>مقالات مختارة</h2>
                <div className="d-flex justify-content-between">
                    <p className="d-flex justify-content-start fs-5">محتوى منتقى لبدء رحلة تعلمك</p>
                    <Link to = {'/blog'} className='btn text-white ms-3 rounded-4 d-flex justify-content-end show-all' style={{backgroundColor :'#FF6900'}}>عرض الكل </Link>
                </div>
            </div>

            
           <div className="m-4">
            {posts.filter(post => post.featured === true).map((post) => {
                return <div className="card hover-card mb-3 rounded-5 mb-4" onClick={() => navigate(`/Blogdetails/${post.id}`)}      style={{backgroundColor : '#161616', color : '#919191'}}>
                            <div className="row g-0">
                                <div className="col-md-6 card-img-container position-relative ">
                                    <img src= {post.image} className="img-fluid h-100 rounded-5 rounded-start" alt={post.title} />
                                    <span className="badge text-white position-absolute top-0 end-0 m-3 rounded-pill px-3 py-2"style={{backgroundColor:'#FF6900'}} > <i class="fa-solid fa-star ms-1"></i>مميز</span>
                                </div>
                                <div className="col-md-6 p-3">
                                    <div className="card-body">
                                        <div style={{fontSize : '12px'}}>
                                            <span className="m-2 rounded-pill px-3 py-1 fw-bold" style={{color: '#FF6900', border:'1px solid #432612', backgroundColor:'#2E1E14'}}>{post.category}</span>
                                            <span><i class="fa-regular fa-clock m-1"></i>{post.readTime}</span>
                                        </div>
                                        <h5 className="card-title card-title-hover text-white fw-bold fs-3 py-3">{post.title}</h5>
                                        <p className="card-text pb-4 ">{post.excerpt}</p>
                                        <div className="d-flex justify-content-between pt-5">
                                            <div className='d-flex justify-content-start'>
                                                <img  src={post.author.avatar} alt={post.author.name} className="rounded-circle mt-1" style={{ maxHeight: '40px' }} />
                                                <div className='me-2'>
                                                  <div className="text-white fw-bold ">{post.author.name}</div>
                                                  <div style={{fontSize : "12px"}}>{post.date}</div>
                                                </div>
                                            </div>
                                            <div className="m-2 d-flex justify-content-end">
                                                <span className=" m-2 fw-bold" style={{color: '#FF6900'}}>اقرأ المقال </span>
                                                <Link to = {''} className='btn p-2 rounded-circle btn-hover '>       <i class="fa-solid fa-arrow-left"></i>
                                                </Link>
                                            </div>
                                        </div>
                                     </div>
                                </div>
                            </div>
                        </div>
                        }
                    )}
           </div>
        </section>
     </>
    )
}