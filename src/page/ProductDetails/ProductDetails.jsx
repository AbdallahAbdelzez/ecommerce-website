import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FaRegStar, FaStar } from "react-icons/fa6";
import { FaStarHalfAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { FaRegHeart, FaShare } from "react-icons/fa";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import "./ProductDetails.css";
import ProductDetailsLoading from "./ProductDetailsLoading";
import Slideprouduct from '../../component/SlideComponent/Slideprouduct';
import SlideprouductLoading from '../../component/SlideComponent/SlideprouductLoading';
import { CartContext } from '../../component/Context/CartContext';
import toast from 'react-hot-toast';
import PageTransition from '../../component/PageTransition';
function ProductDetails() {
  const { id } = useParams();
  const [productDetails, setproductDetails] = useState(null)
  const [categori, setCategory] = useState([])
  const [loading, setLoading] = useState(true);
  const [loadingCategori, setLoadingCategori] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setproductDetails(data)
      } catch (error) {
        console.log("Errore Fetching Product", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])
  useEffect(() => {
    const fetchProduct = async () => {
      if (!productDetails) return;
      try {
        const res = await fetch(`https://dummyjson.com/products/category/${productDetails.category}`);
        const data = await res.json();
        setCategory(data.products)
      } catch (error) {
        console.log("Errore Fetching category", error)
      } finally {
        setLoadingCategori(false)
      }
    }
    fetchProduct()
  }, [productDetails?.category])
  const [img, setImg] = useState(0)

  const { cartItems, addToCart, favoritesItems, addToFavorite, removeFromFavorites } = useContext(CartContext)
  if (loading) return (<ProductDetailsLoading />);
  if (!productDetails) return (<p>product not found</p>);
  // favorite
  const inFavorite = favoritesItems.some(
    favoritesItem => favoritesItem.id === productDetails.id
  )
  const handleAddToFavorite = () => {

    if (inFavorite) {
      removeFromFavorites(productDetails.id)
      toast.error(`${productDetails.title} Removed from favorites`)
    } else {
      addToFavorite(productDetails)
      toast.success(
        <div className='toast_wrapper'>
          {/* <div className="toast"> */}
          <img src={productDetails.images[0]} />
          <div className='toast_info'>
            <h1>{productDetails.title}</h1>
            <p>added to favorites</p>
            <button onClick={() => navigate('/favorites/')}>View Cart</button>
            {/* </div> */}
          </div>

        </div>,
        { duration: 4500 }
      )
    }

  }
  // Cart
  const inCart = cartItems.some((cartItem) => (
    cartItem.id === productDetails.id
  ))
  const handleAddToCart = () => {
    if (inCart) return;
    addToCart(productDetails);
    toast.success(
      <div className='toast_wrapper'>
        <img src={productDetails.images[0]} />
        <div className='toast_info'>
          <h1>{productDetails.title}</h1>
          <p>added to Cart</p>
          <button onClick={() => navigate('/cart/')}>View Cart</button>
        </div>

      </div>,
      { duration: 4500 }
    )
  }
const rating =productDetails.rating;
// console.log(rating)

  return (
    <PageTransition>
      <div className='container'>
        <div className='productDetails'>
          <div className='img_product'>
            <div className='big_img'>
              <img src={productDetails.images[img]} />
            </div>
            <Swiper
              loop={productDetails.images.length > 3}
              navigation={true}
              slidesPerView={3} // نعرض 3 صور في نفس الوقت
              spaceBetween={10} // المسافة بين كل صورة
              modules={[Navigation]} // إضافة Navigation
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
              }}
            >
              {
                productDetails.images.map((img, index) => (
                  <SwiperSlide key={index} className="img_productdetails">
                    <button onClick={() => setImg(index)}>
                      <img src={img} alt={`image-${index}`} />
                    </button>
                  </SwiperSlide>
                ))
              }
            </Swiper>

          </div>
          <Swiper />
          <div className='detailsproduct'>
            <h1 className='title'>
              {productDetails.title}
            </h1>
            <div className='stars'>
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>
                  {rating >= star ? (
                    <FaStar />
                  ) : rating >= star - 0.5 ? (
                    <FaStarHalfAlt />
                  ) : (
                    <FaRegStar />
                  )}
                </span>
              ))}
            </div>
            <p className='price'>
              {productDetails.price}
            </p>
            <p className='availability'>
              Availability:
              <span>
                {productDetails.availabilityStatus}
              </span>
            </p>
            <p className='brand'>
              Brand:
              <span>
                {productDetails.brand}
              </span>
            </p>
            <p className='description'>
              {productDetails.description}
            </p>
            <h5 className='stock'>
              Hurry Up! Only {productDetails.stock} products left in stock.
            </h5>
            {
              !inCart ?
                <button
                  className='tocard'
                  onClick={() => handleAddToCart()}
                >
                  Add To Cart
                  <TiShoppingCart />
                </button>
                :
                <button className='incard'>
                  Item In Cart
                  <TiShoppingCart />
                </button>
            }
            <div className='icons'>
              <div onClick={handleAddToFavorite} className={`icon ${inFavorite ? "active_span" : ""}`} >
                <FaRegHeart />
              </div>
              <div className='icon'>
                <FaShare />
              </div>
            </div>

          </div>

        </div>
        {
          loadingCategori ?
            <SlideprouductLoading />
            :
            <div className='not_container'>
              <Slideprouduct
                key={productDetails?.category}
                data={categori}
                title={productDetails?.category}
              />
            </div>

        }
      </div>
    </PageTransition>
  )
}
export default ProductDetails

