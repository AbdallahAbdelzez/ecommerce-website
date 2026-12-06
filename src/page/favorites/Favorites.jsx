import React, { useContext } from 'react'
import { FaCheck } from 'react-icons/fa'
import { CartContext } from '../../component/Context/CartContext'
import Product from '../../component/SlideComponent/Product'
import PageTransition from '../../component/PageTransition'
function Favorites() {
    const { favoritesItems } = useContext(CartContext)
    // console.log(favoritesItems)

    return (
        <PageTransition>
            <div className='category_margin FavoritesPage'>
                <div className='container'>
                    <div className="top_slide">
                        <h2>Your Favorites</h2>
                    </div>
                    {favoritesItems.length === 0 ?
                        (<p>No Favorites Products yet.</p>) :
                        (<div className='category_products'>
                            {favoritesItems.map((item) => (
                                <Product key={item.id} item={item} />
                            ))}
                        </div>)}
                </div>
            </div>
        </PageTransition>
    )
}

export default Favorites
