// import React from 'react'
import React, { useEffect, useState } from 'react'
import HeroSlider from '../../component/HeroSlider'
import "./Home.css"
import Slideprouduct from '../../component/SlideComponent/Slideprouduct'
import Loading from '../../component/Loading/Loading'
import SlideprouductLoading from '../../component/SlideComponent/SlideprouductLoading'
import PageTransition from '../../component/PageTransition'
const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "sunglasses",
  "sports-accessories",
]

function Home() {
  const [productes, setProductes] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await Promise.all(
          categories.map(async (categori) => {
            const res = await fetch(`https://dummyjson.com/products/category/${categori}`);
            const data = await res.json();
            return ({ [categori]: data.products })
          })
        )
        const productsData = Object.assign({}, ...result);
        setProductes(productsData);
      } catch (error) {
        console.log("Errore Fetching", errore)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  // console.log(productes)
  return (
    <PageTransition>
      <HeroSlider />
      {
        loading ?
          (categories.map((category) => (
            <SlideprouductLoading key={category} />
          )))
          :
          (categories.map((category) => (
            <Slideprouduct key={category} data={productes[category]} title={category} />
          )))
      }
    </PageTransition>
  )
}

export default Home

{/* (categories.map((category)=>(
        <Slideprouduct key={category} data={productes[category]} title={category} />
        ))) */}





// const [products, setProducts] = useState([])
// useEffect(() => {
// fetch('https://dummyjson.com/products')
//   .then(res => res.json())
//   .then(data => setProducts(data.products))
// }, [])
// console.log(products.category)
//   const phonesss = products.filter(p => p.category === "smartphones")
// useEffect(() => {
//   console.log("phones:", phonesss)
// }, [phonesss])