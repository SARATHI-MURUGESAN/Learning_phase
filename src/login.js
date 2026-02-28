import React from 'react';
import './login.css'
const Login=()=> {
    return(
        <center>
        <div className='text' >
        <h2>welcome to this page</h2>
        <p> fill the from than see the website</p>
        <form>
         <div> <input type="email" placeholder="enter your email"/></div>
            <br/>
         <div> <input type="password" placeholder="enter your password"/></div><br/>
        <div>  <a href="#" className='forgot'>forget password?</a>
          
         <button className='saro'>login</button></div>
        </form>
        </div>
        </center>
        
    );
}
export default Login
