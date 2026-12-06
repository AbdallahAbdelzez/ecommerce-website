import React, { useState } from 'react'
import toast from 'react-hot-toast';

function LogIn({logIn}) {
    const handleSbumit = (e) => {
        e.preventDefault();
        if (!formDataSignUp.name.trim()) {
            return toast.error("Please enter your name");
        }
        if (!formDataSignUp.password.trim()) {
            return toast.error("Please enter your password");
        }
        toast.success("Logged in successfully")
    }
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })
    const handleOnChange = (e) => (
        setFormData((prev) => (
            {
                ...prev,
                [e.target.name]: e.target.value
            }
        ))
    )
    // console.log(formData)
    return (
        <>
            <form onSubmit={handleSbumit}>
                <input type='email' name="email" value={formData.email} placeholder='Email' onChange={handleOnChange} />
                <input type='password' name="password" value={formData.password} placeholder='Password' onChange={handleOnChange} />
                <button type='submit'>Login</button>
                <span onClick={() => (logIn(false))}>you do not have a account</span>
            </form>
            {/* <p>you do not have a account</p> */}
        </>
    )
}

export default LogIn
