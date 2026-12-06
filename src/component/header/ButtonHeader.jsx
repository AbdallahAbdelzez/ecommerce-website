import React, { useEffect, useState } from 'react'
import { IoMdMenu } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom';
import { PiSignInFill } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";

function ButtonHeader() {
  const [categories, setCategories] = useState([]);

  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [linkOpen, setlinkOpen] = useState(false);

  const NavLinks = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Accessories", link: "/accessories" },
    { name: "Blog", link: "/blog" },
    { name: "Contact", link: "/contact" }
  ]
  const location = useLocation();
  // useEffect(() => {
  //   fetch('https://dummyjson.com/products/categories')
  //   .then((res)=>res.json())
  //   .then((data)=>setCategories(data))
  // },[]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/categories');
        const data = await res.json()
        setCategories(data)
      } catch {
        console.log("Errore Category", errore)
      }
    }
    fetchCategories()
  }, [])
  useEffect(() => (
    setlinkOpen(false)
  ),[location])
  // console.log(linkOpen);

  return (
    <div className='btm_header'>
      <div className='container'>
        <nav className='nav'>
          <div className='category_nav'>
            <div className="category_btn"
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)} >
              <IoMdMenu />
              <p>Browse Category</p>
              <MdOutlineArrowDropDown style={{ transform: isCategoriesOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
            </div>
            <div className={` category_nav_list ${isCategoriesOpen ? "active" : ""}`}>
              {categories.map((category) => (
                <Link key={category.slug} to={`/categorypage/${category.slug}`}>{category.name}</Link>
              ))}
            </div>
          </div>

          <div className='nav_links'>
            <span onClick={() => setlinkOpen(!linkOpen)} className='menu_nav_links'><IoMdMenu /></span>
            <div className={`nav_links_menu ${linkOpen ? "active" : ""}`}>
              {NavLinks.map((navlink) => (
                <li key={navlink.name} className={location.pathname === navlink.link ? "active" : ""}><Link to={navlink.link}>{navlink.name}</Link></li>
              ))}
            </div>

          </div>
        </nav>
        <div className='nav_regs_icon'>
          <Link to="/"><PiSignInFill /></Link>
          <Link to="/register"><FaUserPlus /></Link>
        </div>
      </div>
    </div>
  )
}

export default ButtonHeader

