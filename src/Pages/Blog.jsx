


import { Link, useNavigate } from "react-router-dom"
import Navbar from "../Components/Navbar"
import img1 from '/src/assets/logo-GdqARQRt.png'
import { useEffect, useState } from "react";
import Home from "./home";


export default function Blog({posts, filteredPosts , setFilteredPosts}) {

    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");
    const [searchTerm, setSearchTerm] = useState("");
    const categories = ["جميع المقالات", ...new Set(posts.map(post => post.category))];
    const [viewMode, setViewMode] = useState("grid");
    const navigate = useNavigate();

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = filteredPosts.slice(
        indexOfFirstPost,
        indexOfLastPost
        );
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);



    useEffect(() => {
        let result = posts;

        if (selectedCategory !== "جميع المقالات") {
            result = result.filter(
            post => post.category === selectedCategory
            );
        }
        if (searchTerm !== "") {
            result = result.filter(post =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        setFilteredPosts(result);
        setCurrentPage(1);
        }, [searchTerm, selectedCategory, posts]);



    return (
        <>
            <section>
                <div className="main-page text-center p-5">
                    <div className="hello border rounded-pill">مدونتنا </div>
                    <h1 className="fw-bold text-white"> استكشف  <span className="orangeword">مقالاتنا</span>
                    </h1>
                    <p className=" fs-4 m-4">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>  
                </div>
            </section>

            {/* search */}
            <div className="container mt-4">
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
                     <input type="text"className="rounded-3 p-2 w-25 bg-dark" placeholder=" ابحث في المقالات..." value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="d-flex gap-2 flex-wrap">
                        {categories.map(cat => (
                        <button
                            key={cat}
                            className="btn btn-sm rounded-3 search-list "
                            style={{
                                backgroundColor: selectedCategory === cat ? "#FF6900" : "#161616",
                                color: selectedCategory === cat ? "#fff" : "#919191",
                            }}
                            onClick={() => setSelectedCategory(cat)}
                            >
                            {cat}
                        </button>
                        ))}
                    </div>
                </div>
            </div>

            <hr />
            {/* cards */}
            <section className="container">
                <div className="d-flex justify-content-between m-5 ">
                    <p className="d-flex justify-content-start  fs-5">
                        عرض {filteredPosts.length} مقالات
                        {selectedCategory !== "جميع المقالات" && (
                            <div>
                                <span className="me-2">في</span>
                                <span className=" text-warning"> {selectedCategory}</span>
                            </div>
                        )}
                    </p>
                    <div className="d-flex gap-2  justify-content-end ">
                        <button className={`btn btn-sm ${viewMode === "grid" ? "btn-warning" : "btn-outline-warning"}`}
                            onClick={() => setViewMode("grid")}
                        >
                            Grid
                        </button>
                        <button className={`btn btn-sm ${viewMode === "list" ? "btn-warning" : "btn-outline-warning"}`}
                            onClick={() => setViewMode("list")}
                        >
                            List
                        </button>
                    </div>
                </div>
                <div className={`row g-4 ${viewMode === "list" ? "row-cols-1" : "row-cols-1 row-cols-md-3"}`}>

                    {currentPosts.map((post) => {
                            return <div className="col" onClick={() => navigate(`/Blogdetails/${post.id}`)}>
                        <div className="card hover-card h-100 rounded-5 " style={{backgroundColor : '#161616' , color : '#919191'}}>
                            <div className="position-relative card-img-container">
                                <img src={post.image} className="card-img-top rounded-5 rounded-bottom" alt="..."  />
                                <span className="badge bg-dark text-white position-absolute top-0 end-0 m-3 rounded-pill px-3 py-2">{post.category}</span>
                            </div>
                            <div className="card-body">
                                <div>
                                    <span className="m-2">
                                        <i class="fa-regular fa-clock"></i> {post.readTime}
                                    </span>
                                    <span className=""></span>
                                    <span>{post.date}</span>
                                </div>
                                <h3 className="card-title card-title-hover text-white fw-bold my-3 fs-4">{post.title}</h3>
                                <p className="card-text">{post.excerpt}</p>
                                <hr />
                                <div className="d-flex justify-content-between">
                                    <div className='d-flex justify-content-start'>
                                                <img  src={post.author.avatar} alt={post.author.name} className="rounded-circle mt-1" style={{ maxHeight: '40px' }} />
                                                <div className='m-2'>
                                                  <div className="text-white fw-bold" style={{fontSize: '14px'}}>{post.author.name}</div>
                                                  <div style={{fontSize: '12px'}}>{post.author.role}</div>
                                                </div>
                                    </div>
                                    <div className="m-2 d-flex justify-content-end">
                                        <Link to = {''} className='btn  p-2 rounded-circle btn-hover '>
                                            <i class="fa-solid fa-arrow-left"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                        }
                    )}
                </div>

                <nav className="d-flex justify-content-center my-5">
                    <ul className="pagination ">
                        {Array.from({ length: totalPages }).map((_, index) => (
                        <li
                            key={index}
                            className={`page-item  ${
                            currentPage === index + 1 ? "active" : ""
                            }`}
                        >
                            <button
                            className=" px-3 py-2 m-1 text-white page-number"
                            style={
                                {backgroundColor: currentPage === index + 1 ? "#FF6900" : "#161616",}
                            }
                            onClick={() => setCurrentPage(index + 1)}
                            >
                            {index + 1}
                            </button>
                        </li>
                        ))}
                    </ul>
                </nav>

            </section>
        </>
  )
}
