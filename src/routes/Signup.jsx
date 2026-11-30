import React, { useState } from 'react'
import blackBook from '../assets/images/book black.png'
import team from '../assets/images/small-team-discussing-ideas.png'
import { Link } from 'react-router-dom'
import { EyeOff, Eye } from 'lucide-react'
import PasswordInput from '../components/PasswordInput'

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className='min-h-screen p-4 md:grid md:place-content-center'>
      <div className='flex gap-2 items-center mb-6'>
        <img src={blackBook} alt="LearnFlow logo"/>
        <p className='font-bold'>LearnFlow</p>
      </div>
      <div className='md:flex md:items-center'>
        <div className='border border-dark-gray p-4 rounded-md md:w-1/2 md:p-12'>
          <p>Welcome !</p>
          <h1 className='font-bold text-2xl md:text-4xl mt-4'>Sign up to</h1>
          <p>Lorem Ipsum is simply</p>
          <form className='mt-4 grid gap-3'>
            <div>
              <label htmlFor='email'>Email</label>
              <input id="email" type="email" placeholder='Enter your email' className='border border-dark-gray block w-full placeholder:text-sm py-2 px-3 rounded-md outline-none'/>
            </div>
            <div>
              <label htmlFor='user-name'>User name</label>
              <input id="user-name" type="text" placeholder='Enter your user name' className='border border-dark-gray block w-full placeholder:text-sm py-2 px-3 rounded-md outline-none'/>
            </div>
            <div>
              <label htmlFor='password'>Password</label>
              <PasswordInput placeholder='Enter your Password' id='password'/>
            </div>
            <div>
              <label htmlFor='confirm-password'>Confirm Password</label>
              <PasswordInput placeholder='Confirm your Password' id='confirm-password'/>
            </div>
            <button type="submit" className='bg-eerie-black text-white hover:bg-safron-yellow hover:text-eerie-black py-2 rounded-md hover:bg-safron-yellow font-bold transition-all duration-200 ease-in-out'>Register</button>
          </form>
          <p className='text-dark-gray text-center mt-3'>Already have an account? <Link className='text-eerie-black hover:text-safron-yellow font-bold transition-all duration-200 ease-in-out'>Login</Link></p>
        </div>
        <img src={team} alt="A small team discussing" className='md:w-1/2'/>
      </div>
    </div>
  )
}

export default Signup