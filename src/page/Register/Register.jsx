import React, { useState } from 'react'
import LogIn from '../../component/Log_sign/LogIn'
import "./Register.css"
import SignUp from '../../component/Log_sign/SignUp'
function Register() {
    const [logIn, setLogIn] =useState(false);
    console.log(logIn)
    return (
        <div className='register'>
            <div className='register-box'>
            {logIn ? 
            <LogIn logIn={setLogIn} />:
            <SignUp logIn={setLogIn} />
            }
            
                
            </div>
        </div>
    )
}

export default Register
