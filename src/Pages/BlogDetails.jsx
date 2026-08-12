import React from 'react'
import { useParams } from 'react-router-dom';

export default function BlogDetails({posts}) {
  const { id } = useParams(); 
  const post = posts.find((p) => p.id.toString() === id); 

  return (
        <div className="position-relative text-white rounded"
            style={{
            height: "400px",
            backgroundImage: `url(${post.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            }}
        >
            
        <div className="position-absolute top-0 start-0 w-100 h-100"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        </div>
            <h1 className="position-absolute text-center" style={{ zIndex: 2 }}>
            {post.title}
            </h1>
        </div>
  
  );
}
