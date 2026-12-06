import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import PageTransition from '../component/PageTransition';
import Product from '../component/SlideComponent/Product';
import SlideprouductLoading from '../component/SlideComponent/SlideprouductLoading';

function SearchResults() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const query = new URLSearchParams(useLocation().search).get("query");
    useEffect(() => {
        if(!query) return ;
        const fetchReuselts = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
                const data = await res.json();
                setResults(data.products)
            } catch (error) {
                console.log("Errore Fetching Product", error)
            } finally {
                setLoading(false)
            }
        }
        fetchReuselts()
    }, [query])
    console.log(results)
    return (
        <PageTransition>
            <div className='category_margin FavoritesPage'>
                <div className='container'>
                    <div className="top_slide">
                        <h2>Results for: {query}</h2>
                    </div>
                    {loading ?(<SlideprouductLoading key={query} />):(results.length === 0 ?
                        (<p>No Favorites Products yet.</p>) :
                        (<div className='category_products'>
                            {results.map((item) => (
                                <Product key={item.id} item={item} />
                            ))}
                        </div>))}
                </div>
            </div>
        </PageTransition>
    )
}

export default SearchResults
