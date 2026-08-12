import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
       <div className='text-center main-page p-5'>
            <div className='fw-bold' style={{fontSize : '180px' , color : '#FD8D00'}}>404</div>
            <div></div>
            <h2 className='fw-bold text-white'>عفواً! الصفحة غير موجودة</h2>
            <p className='fs-5 mt-4'>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى <br />المسار الصحيح.</p>
            <div className="m-5 ">
                <Link to = {'/home'} className='btn ms-3 rounded-pill text-white fw-bold show-all px-5 py-3' style={{backgroundColor : '#FF6900'}}><i class="fa-regular fa-house m-2"></i>الذهاب للرئيسية 
                </Link>
                <Link to = {'/blog'} className='btn rounded-pill text-white fw-bold dark-button border border-dark px-5 py-3'> 
                <i class="fa-regular fa-newspaper m-2"></i>
                تصفح المقالات    
                </Link>
            </div>
       </div>
    </>
  )
}
