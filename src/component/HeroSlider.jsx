import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';

function HeroSlider() {
  return (
    <>
    <div className='hero'>
        <div className='container'>
            <Swiper 
                loop={true}
                pagination={true} 
                autoplay={{delay: 2500,
                disableOnInteraction: false,
                }}
                modules={[Autoplay,Pagination]} 
                className="mySwiper">
                <SwiperSlide>
                    <div className='content'>
                    <h4>Introducing the new</h4>
                    <h3>Microsoft Xbox <br/>360 Controller</h3>
                    <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                    <Link to='/' className='btn'>Shop Now</Link>
                    </div>
                    <img src='/src/img/banner_Hero1.jpg'/>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='content'>
                    <h4>Introducing the new</h4>
                    <h3>Microsoft Xbox <br/>360 Controller</h3>
                    <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                    <Link to='/' className='btn'>Shop Now</Link>
                    </div>
                    <img src='/src/img/banner_Hero2.jpg'/>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='content'>
                    <h4>Introducing the new</h4>
                    <h3>Microsoft Xbox <br/>360 Controller</h3>
                    <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                    <Link to='/' className='btn'>Shop Now</Link>
                    </div>
                    <img src='/src/img/banner_Hero3.jpg'/>
                </SwiperSlide>
            </Swiper>
        </div>
    </div>     
    </>
  )
}

export default HeroSlider;










// import React, { useEffect, useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// // استيراد تنسيقات Swiper
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

// function HeroSlider() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     // جلب البيانات من API
//     fetch('https://dummyjson.com/products?limit=10')
//       .then((res) => res.json())
//       .then((data) => setProducts(data.products));
//   }, []);

//   return (
//     <div style={{ padding: '50px', backgroundColor: '#f5f5f5' }}>
//       <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>منتجاتنا المختارة</h2>
      
//       {products.length > 0 ? (
//         <Swiper
//           modules={[Navigation, Pagination, Autoplay]}
//           spaceBetween={20}
//           slidesPerView={3} // عرض 3 صور في وقت واحد
//           navigation
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 2500 }}
//           breakpoints={{
//             320: { slidesPerView: 1 }, // صورة واحدة للموبايل
//             768: { slidesPerView: 2 }, // صورتين للتابلت
//             1024: { slidesPerView: 3 }, // 3 صور للديسكتوب
//           }}
//         >
//           {products.map((product) => (
//             <SwiperSlide key={product.id}>
//               <div className="product-card">
//                 <img 
//                   src={product.thumbnail} 
//                   alt={product.title} 
//                   style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} 
//                 />
//                 <h4 style={{ marginTop: '10px' }}>{product.title}</h4>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       ) : (
//         <p>جاري تحميل الصور...</p>
//       )}
//     </div>
//   );
// }

// export default HeroSlider;
