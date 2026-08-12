import React from 'react'
import { Link } from 'react-router-dom'
export default function Footer() {
  return (
   <div className="">
    <footer className="text-center text-lg-start bg-black mt-5 border-top border-secondary ">
      <div className="container p-4 pb-0 text-end ">
        <section className=''>
            <div className="row">
              <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3 mb-5   ">
                <span className=' text-white px-2 m-2 fs-5' style={{backgroundColor :'#FF6900'}}>ع</span>
                <span className="text-white mb-4 font-weight-bold m-2">
                  عدسة
                </span>
                <p>
                  مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم
                </p>
                 <div className=" d-flex justify-content-center " >
                  <a className="btn border-dark btn-floating m-1 text-white footer-icon rounded-2 fs-4 px-2 py-0" role="button" style={{backgroundColor :'#161616'}} href='https://x.com/'><i className="fab fa-x" /></a>
                  <a className="btn border-dark btn-floating m-1 text-white footer-icon rounded-2 fs-4 px-2 py-0" role="button" style={{backgroundColor :'#161616'}} href='https://github.com/'><i className="fab fa-github" /></a>
                  <a className="btn border-dark btn-floating m-1 text-white footer-icon rounded-2 fs-4 px-2 py-0" role="button" style={{backgroundColor :'#161616'}} href='https://www.linkedin.com/'><i className="fab fa-linkedin" /></a>
                  <a className="btn border-dark btn-floating m-1 text-white footer-icon rounded-2 fs-4 px-2 py-0" role="button" style={{backgroundColor :'#161616'}} href='https://www.youtube.com/'><i className="fab fa-youtube" /></a>
                </div>
              </div>
              <hr className="w-100 clearfix d-md-none" />
        
              <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
                <h6 className="text-white mb-4 font-weight-bold">استكشف</h6>
                <p>
                  <Link className='footer-list' style={{color: '#919191' , textDecoration : 'none'}}  to ='home'>الرئيسية </Link>
                </p>
                <p>
                  <Link className='footer-list' style={{color: '#919191' , textDecoration : 'none'}} to ='blog'>المدونة</Link>
                </p>
                <p>
                  <Link className='footer-list' style={{color: '#919191' , textDecoration : 'none'}} to ='about'>من نحن</Link>
                </p>
              </div>
              <hr className="w-100 clearfix d-md-none" />


              <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
                <h6 className="text-white mb-4 font-weight-bold">
                  التصنيفات
                </h6>
                <p>
                  <Link className='footer-list'  style={{color: '#919191' , textDecoration : 'none'}} to =''>اضاءة</Link>
                </p>
                <p>
                  <Link className='footer-list'  style={{color: '#919191' , textDecoration : 'none'}} to =''>بورتريه</Link>
                </p>
                <p>
                  <Link className='footer-list'  style={{color: '#919191' , textDecoration : 'none'}} to =''>مناظر طبيعية</Link>
                </p>
                <p>
                  <Link className='footer-list'  style={{color: '#919191' , textDecoration : 'none'}} to =''>تقنيات</Link>
                </p>
              </div>
              <hr className="w-100 clearfix d-md-none" />
              
              <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
                <h6 className="text-white mb-4 font-weight-bold">ابقى على اطلاع</h6>
                <p>اشترك للحصول على أحدث المقالات والتحديثات</p>
                <div className='d-flex flex-column'>
                  <input type='text' className=' rounded-3 px-4 py-2  m-2' style={{backgroundColor :'#161616'}}
                  placeholder='ادخل بريدك الالكتروني'>
                  </input>
                  <button className='btn rounded-pill px-4 py-2 text-white show-all m-2' style={{backgroundColor :'#FF6900'}}>اشترك</button>
                </div>
              </div>
            </div>
        </section>

      <hr style={{width : '100vw' }}/>

        <section className="p-3 pt-0">
          <div className=" d-flex justify-content-between">
            <div className="d-flex justify-content-start">
              <div>
                 © 2026 عدسة. صنع بكل <i className='fa-solid fa-heart' style={{color :'#FF6900'}}></i> جميع الحقوق محفوظة.
              </div>
           </div>
            <div className="d-flex justify-content-end">
              <span className='ms-4'>سياسة الخصوصية</span>
              <span>شروط الخدمة</span>
            </div>
          </div>
        </section>
      </div>
    </footer>
  </div>
  )
}

