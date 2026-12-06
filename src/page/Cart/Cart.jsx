import React, { useContext } from 'react'
import { CartContext } from '../../component/Context/CartContext';
import "./Cart.css"
import { MdDelete } from "react-icons/md";
import PageTransition from '../../component/PageTransition';

function Cart() {
  const { cartItems, increaseQuantity, removeFromCart, decreaseQuantity } = useContext(CartContext);
  const totalPrice = cartItems.reduce(
    (acc, item) => (
      acc + item.price * item.quantity

    ), 0
  )
  const totalQuantity = cartItems.reduce(
    (acc, item) => (
      acc + item.quantity

    ), 0
  )

  // console.log(cartItems)
  return (
    <PageTransition>
      <div className='cart_flex'>
        <div className='cart'>
          <h1>Order Summary</h1>
          <div className='item'>
            {
              !cartItems.length ?
                (<h3>Your Cart is empty.</h3>) :
                (cartItems.map((cartItem) => (
                  <div className='cart_item' key={cartItem.id}>
                    <img className='img_card' src={cartItem.images[0]} />
                    <div className='info-cart'>
                      <div className='cart_info'>
                        <h4>{cartItem.title}</h4>
                        <p className='price'>{cartItem.price}</p>
                        <div className='btn_card'>
                          <button onClick={() => decreaseQuantity(cartItem.id)}>-</button>
                          <span>{cartItem.quantity}</span>
                          <button onClick={() => increaseQuantity(cartItem.id)}>+</button>
                        </div>
                      </div>
                      <button className='remove' onClick={() => removeFromCart(cartItem.id)}><MdDelete /></button>
                    </div>
                  </div>
                )))
            }
          </div>
          {/* <div className='total_quantity_Price'>
          
        </div> */}
          <div className="button_div">
            <div className='quantity total'>
              <p>Quantity : </p>
              <span>{totalQuantity}</span>
            </div>
            <div className='totalPrice total'>
              <p>Total Price : </p>
              <span>{totalPrice.toFixed(2)}</span>
            </div>
            <button className='place_order' type='submit'>Place Order</button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

export default Cart
