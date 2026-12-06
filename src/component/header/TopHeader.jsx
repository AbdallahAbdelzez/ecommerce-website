import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Logo from "../../img/logo1.png"
import { FaRegHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import "./header.css"
import { CartContext } from '../Context/CartContext';
import SearchBox from './SearchBox';
function TopHeader() {

  const { cartItems, favoritesItems} = useContext(CartContext);

  return (
    <div className='top_header'>

      <div className='container'>
        <Link to="/" className='logo'> <img src={Logo} alt='logo' /></Link>
        <SearchBox />
        <div className='header_icons'>
          <Link to={"/favorites/"}>
            <div className='icon'>
              <FaRegHeart />
              <span className='count'>{favoritesItems.length}</span>
            </div>
          </Link>
          <Link to={"/cart/"}>
            <div className='icon'>
              <FaCartShopping />
              <span className='count'> {cartItems.length}</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TopHeader

