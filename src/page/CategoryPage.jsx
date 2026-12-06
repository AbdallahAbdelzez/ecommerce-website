import React, { useEffect, useState } from 'react'
import Slideprouduct from '../component/SlideComponent/Slideprouduct'
import { data, useParams } from 'react-router-dom';
import SlideprouductLoading from '../component/SlideComponent/SlideprouductLoading';
import Product from '../component/SlideComponent/Product';
import PageTransition from '../component/PageTransition';

function CategoryPage() {
    const { category } = useParams();
    const [categoryProducts, setCategoryProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/category/${category}`);
                const data = await res.json()
                setCategoryProducts(data)
            } catch (error) {
                console.log('Error Category', error);
            } finally { setLoading(false) };
        }
        fetchCategory();
    }, [category])
    console.log(category)
    console.log(categoryProducts)
    return (
        <PageTransition>
            <div className="category_margin">
                {loading ?
                    (<SlideprouductLoading />)
                    :
                    (
                        <div className="container">
                            <div className="top_slide">
                                <h2>{category} : {categoryProducts.limit}</h2>
                                <p>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                    Molestias, voluptates?
                                </p>
                            </div>

                            <div className="category_products">
                                {categoryProducts.products.map((item, index) => (
                                    <Product item={item} key={index} />
                                ))}
                            </div>
                        </div>
                    )
                }
            </div>
        </PageTransition>
    )
}



export default CategoryPage
