import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function SearchBox() {
    const [searchTerm, setSearchTerm] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const location = useLocation()
    const navigate = useNavigate();
    const handleSbumit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
        }
        setSuggestions([]);
    };
    useEffect(() => {
        const fetchSuggestions = async () => {
            if (!searchTerm.trim()) {
                setSuggestions([])
                return;
            }
            try {
                const res = await fetch(`https://dummyjson.com/products/search?q=${searchTerm}`);
                const data = await res.json();
                setSuggestions(data.products.slice(0, 5) || [])
            } catch (error) {
                console.log("Errore Fetching Product", error)
            }
        }
        const timer = setTimeout(() => (
            fetchSuggestions()
        ), 400)
        return () => clearTimeout(timer)
    }, [searchTerm])
    useEffect(() => {
        setSuggestions([]);
    }, [location])
    // console.log(suggestions)
    return (
        <div className='searchBox_container'>
            <form onSubmit={handleSbumit} className='search_box'>
                <input type='text' name='search'
                    id='search'
                    placeholder='Search form Products'
                    onChange={(e) => (setSearchTerm(e.target.value))}
                    autoComplete="off"
                />
                <button type='submit'><FaSearch /></button>
            </form>
            {suggestions.length > 0 && (
                <ul className='suggestions'>
                    {
                        suggestions.map((item) => (
                            <li key={item.id}>
                                <Link to={`/products/${item.id}`}>
                                    <img src={item.images[0]} alt="" />
                                    <span>{item.title}</span>
                                </Link>
                            </li>

                        ))
                    }
                </ul>
            )
            }
        </div>
    )
}

export default SearchBox
