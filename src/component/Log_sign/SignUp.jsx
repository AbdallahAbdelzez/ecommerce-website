import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

function SignUp({logIn}) {
    const handleSbumit = (e) => {
        e.preventDefault();
        if (!formDataSignUp.name.trim()) {
            return toast.error("Please enter your name");
        }

        if (!formDataSignUp.phone.trim()) {
            return toast.error("Please enter your phone number");
        }

        if (!formDataSignUp.address.trim()) {
            return toast.error("Please enter your address");
        }

        if (!formDataSignUp.email.trim()) {
            return toast.error("Please enter your email");
        }

        if (!formDataSignUp.password.trim()) {
            return toast.error("Please enter your password");
        }

        toast.success("Account created successfully");
    }
    const [formDataSignUp, setFormDataSignUp] = useState({
        name: "",
        phone: "",
        address: "",
        email: "",
        password: "",
    })
    const handleOnChange = (e) => (
        setFormDataSignUp((prev) => (
            {
                ...prev,
                [e.target.name]: e.target.value
            }
        ))
    )
    
    return (
        <form onSubmit={handleSbumit}>
            <input type='text' name="name" value={formDataSignUp.name} placeholder='Name' onChange={handleOnChange} />
            <input type='tel' name="phone" value={formDataSignUp.phone} placeholder='Phone Number' onChange={handleOnChange} />
            <input type='text' name="address" value={formDataSignUp.address} placeholder='Address' onChange={handleOnChange} />
            <input type='email' name="email" value={formDataSignUp.email} placeholder='Email' onChange={handleOnChange} />
            <input type='password' name="password" value={formDataSignUp.password} placeholder='Password' onChange={handleOnChange} />
            <button type='submit'>Sign Up</button>
            <span onClick={() => (logIn(true))}>You already have an account</span>
        </form>
    )
}

export default SignUp
