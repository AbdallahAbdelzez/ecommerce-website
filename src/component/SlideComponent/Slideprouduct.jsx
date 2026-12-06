// import React from 'react'
import React, { useEffect, useState } from 'react'
import Product from './Product'
import "./SlideProduct.css"

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
function Slideprouduct({ data, title }) {

  // const [Phones, setPhones] = useState([]);
  // const [loading, setLoading] = useState(true);
  // useEffect(()=>{fetch('https://dummyjson.com/products/category/smartphones')
  // .then(res => res.json())
  // .then((data)=>setPhones(data.products))},[])
  //  useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const res = await fetch("https://dummyjson.com/products/category/smartphones");
  //       const data = await res.json();
  //       setPhones(data.products);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };

  //   fetchData();
  // }, []);
  // console.log(Phones)
  // console.log(data)
  return (
    <div className='slidce_prouduct sldice'>
      <div className='container'>
        <div className='top_slide'>
          <h2>{title.replace("-", " ")}</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?</p>
        </div>
        <Swiper
          loop={data.length > 5}
          navigation={true} // تفعيل الأسهم
          // pagination={{ clickable: true }}
          autoplay={{ delay: 2500 }}
          slidesPerView={5}
          spaceBetween={20}
          modules={[Autoplay, Navigation]} // إضافة Navigation هنا
          className="mySwiper"
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            480: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
            1300: {
              slidesPerView: 5,
            },
          }}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id}>
              <Product item={item} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </div>
  )
}

export default Slideprouduct
