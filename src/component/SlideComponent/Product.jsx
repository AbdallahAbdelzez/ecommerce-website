import { FaCheck } from "react-icons/fa";
import { FaRegStar, FaStar } from "react-icons/fa6";
import { FaStarHalfAlt , FaRegHeart , FaCartArrowDown , FaShare} from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import toast from "react-hot-toast";
function Product({item}) {

    const {cartItems, addToCart, favoritesItems, addToFavorite, removeFromFavorites} = useContext(CartContext);
    const [active, setActive] = useState("")
    const navigate = useNavigate();
    // favorite
    const inFavorite = favoritesItems.some(
        favoritesItem => favoritesItem.id === item.id
    ) 
    const handleAddToFavorite = () => {

        if(inFavorite){
            removeFromFavorites(item.id)
            toast.error(`${item.title} Removed from favorites`)
        }else{
            addToFavorite(item)
            toast.success(
                <div className='toast_wrapper'>
                    {/* <div className="toast"> */}
                    <img src={item.images[0]} />
                    <div className='toast_info'>
                        <h1>{item.title}</h1>
                        <p>added to favorites</p>
                        <button onClick={() => navigate('/favorites/')}>View Cart</button>
                        {/* </div> */}
                    </div>

                </div>,
                { duration: 4500 }
            ) 
        }
        
    }




    // cart
    const inCart = cartItems.some(
    cartItem => cartItem.id === item.id
    );
    const handleAddToCart = () => {
        if(inCart) return;
        addToCart(item);
        toast.success(
            <div className='toast_wrapper'>
            {/* <div className="toast"> */}
                <img src={item.images[0]} />
                <div className='toast_info'>
                    <h1>{item.title}</h1>
                    <p>added to Cart</p>
                    <button onClick={() => navigate('/cart')}>View Cart</button>
                {/* </div> */}
            </div>
                
            </div>,
        {duration: 4500}
        )
    }
    const stars = [];

for (let i = 1; i <= 5; i++) {
  if (item.rating >= i) {
    stars.push(<FaStar key={i} />);
  } else if (item.rating >= i - 0.5) {
    stars.push(<FaStarHalfAlt key={i} />);
  } else {
    stars.push(<FaRegStar key={i} />);
  }
}
    // console.log(item.rating)
  return (
    <div  className='product'>
        <Link to={`/products/${item.id}`}>
            <span className={`in_cart ${inCart ? "active" : ""}`}> <FaCheck />     In Cart</span>
            <div className='img_product'>
            <img src={item.images[0]} alt={item.title}/>
            </div>
            <p className='name_product'>
                {item.title}
            </p>
            <div className='stars'>
            {stars}
                {/* <FaStar />  
                <FaStar />  
                <FaStar />  
                <FaStar />   */}
            </div>
            <div className='price'>
                <span>$ {item.price}</span>
            </div>
            
        </Link>
        <div className='icon'>
                <span onClick={handleAddToCart} className={inCart ? "active_span" : ""}><FaCartArrowDown /></span>
                <span onClick={handleAddToFavorite} className={inFavorite ? "active_span" : ""}><FaRegHeart /></span>
                <span><FaShare /></span>
        </div>
        
    </div>
  )
}

export default Product





    // <div className='product'>
    //     <div className='img_product'>
    //         <img src="https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/1.webp"/>
    //     </div>
    //     <p className='name_product'>LoremLoremLorem
    //     LoremLoremLoremLoremLoremLorem
    //     LoremLoremLorem</p>
    //     <div className='stars'>
    //       <FaStar />  
    //       <FaStar />  
    //       <FaStar />  
    //       <FaStar />  
    //       <FaStarHalfAlt />
    //     </div>
    //     <div className='price'><span>$10000</span></div>
    //     <div className='icon'>
    //         <span><FaCartArrowDown /></span>
    //         <span><FaRegHeart /></span>
    //         <span><FaShare /></span>
    //     </div>
// import React, { useEffect, useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// // استيراد تنسيقات Swiper الأساسية
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

// function Product() {
//   const [phones, setPhones] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // جلب الهواتف فقط من الـ API
//     fetch('https://dummyjson.com/products/category/smartphones')
//       .then((res) => res.json())
//       .then((data) => {
//         setPhones(data.products);
//         setLoading(false);
//       })
//       .catch((err) => console.error("Error fetching phones:", err));
//   }, []);

//   if (loading) return <div className="loader">جاري جلب الهواتف...</div>;

//   return (
//     <div className="phone_section" style={{ padding: '40px 0' }}>
//       <div className="container">
//         <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>أحدث الهواتف الذكية</h2>
        
//         <Swiper
//           modules={[Navigation, Pagination, Autoplay]}
//           spaceBetween={20}
//           slidesPerView={3} // عرض 3 هواتف
//           navigation={true}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 3000 }}
//           breakpoints={{
//             320: { slidesPerView: 1 }, // هاتف واحد للموبايل
//             768: { slidesPerView: 2 }, // هاتفين للتابلت
//             1024: { slidesPerView: 3 }, // 3 هواتف للديسكتوب
//           }}
//           className="phoneSwiper"
//         >
//           {phones.map((phone) => (
//             <SwiperSlide key={phone.id}>
//               <div className="phone_card">
//                 <div className="img_wrapper">
//                   <img src={phone.thumbnail} alt={phone.title} />
//                 </div>
//                 <div className="info">
//                   <h3>{phone.title}</h3>
//                   <p className="brand">{phone.brand}</p>
//                   <p className="price">${phone.price}</p>
//                   <button className="btn_buy">اشتري الآن</button>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </div>
//   );
// }

// export default Product;