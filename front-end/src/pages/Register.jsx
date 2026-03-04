import React, { useState } from 'react'
import { Input } from '../components/ui/input';
import axios from 'axios';
import { BACKEND_API_URL } from '../api/server';
import { LuLoaderCircle } from "react-icons/lu";

function Register() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');
    const [accept, setAccept] = useState(false);
    const [emailError, setEmailError] = useState();
    const [loading, setLoading] = useState(false);

    async function handelFromSubmit(e){
      let flag = true;
      e.preventDefault();
      setAccept(true);
      if(fullName === '' || email === '' || password.length < 8 || age === '') {
        flag = false;
      } else flag = true;

      try{
        if(flag){
          let res = await axios.post('http://127.0.0.1:8000/api/register', {
            fullname: fullName,
            email: email,
            age: age,
            password: password,
          });
          if(res.status === 201){
            window.location.pathname = '/dashboard';
            window.localStorage.setItem('email', email);
          }
          setLoading(true);
        }
      } catch(err){
        setEmailError(err.response.status);
      }
    }
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50">
  <div className="max-w-5xl w-full mx-auto grid gap-10 md:grid-cols-2 bg-white rounded-3xl shadow-sm border px-6 py-10 md:px-10">
    <div className="flex flex-col justify-center">
      <a href="/" className="flex items-center gap-2 mb-6">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white font-semibold">
          T
        </span>
        <span className="text-xl font-semibold tracking-tight">School Trd</span>
      </a>

      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
        Welcome back
      </h1>
      <p className="text-sm text-gray-600 mb-6">
        Register create your account to continue shopping and track your orders.
      </p>

      <form className="space-y-4" onSubmit={handelFromSubmit}> 
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-800">Full Name</label>
            <Input 
                placeholder='maza' 
                type='text' 
                className='w-full rounded-xl px-3 py-2.5 outline-none'
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
            />
            {fullName === '' && accept && <p className='text-red-600 text-xs'>Full name is required</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-800">Age</label>
            <Input 
                placeholder='age' 
                type='text' 
                className='w-full rounded-xl px-3 py-2.5 outline-none'
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            {age === '' && accept && <p className='text-red-600 text-xs'>age is required</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-800">Email</label>
            <Input 
                placeholder='you@example.com' 
                type='email' 
                className='w-full rounded-xl px-3 py-2.5 outline-none'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            {emailError === 422 && accept && <p className='text-red-600 text-xs'>Email already been taken</p>}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-800">Password</label>
            <a href="#" className="text-xs text-gray-500 hover:text-black">
              Forgot password?
            </a>
          </div>
            <Input 
                placeholder='••••••••' 
                type='password' 
                className='w-full rounded-xl px-3 py-2.5 outline-none'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {password.length < 8 && accept && <p className='text-red-600 text-xs'>Password must be 8 char</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-black py-2.5 text-sm font-medium text-white hover:bg-gray-900 cursor-pointer"
        >
          {loading ? (
              <>
                <span className='flex justify-center items-center gap-2'> 
                  <LuLoaderCircle className='text-2xl'/>
                </span>
              </>
            ) : (
              <>
                <span className='flex justify-center items-center gap-2'>
                  Register
                </span>
              </>
            )
          }
        </button>

        

        <button
          type="button"
          className="w-full rounded-xl border py-2.5 text-sm font-medium text-gray-800 hover:border-black flex items-center justify-center gap-2"
        >
          <span className="i-lucide-lucide icon-google h-4 w-4"></span>
          Continue with Google
        </button>
      </form>

      <p className="mt-4 text-xs text-gray-600">
        Don't have an account?
        <a href="#" className="font-medium text-gray-900 hover:underline">
          Create an account
        </a>
      </p>
    </div>

    <div className="hidden md:flex flex-col justify-between rounded-2xl bg-black px-7 py-8 text-white">
      <div>
        <h2 className="text-2xl font-semibold mb-2">
          Elevate your shopping experience
        </h2>
        <p className="text-sm text-gray-300">
          Save your favorites, track orders in real-time, and unlock exclusive discounts tailored just for you.
        </p>
      </div>

      <div className="mt-8 space-y-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs">
            1
          </span>
          <p>Get personalized product recommendations.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs">
            2
          </span>
          <p>Access your order history anytime.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs">
            3
          </span>
          <p>Enjoy faster checkout with saved details.</p>
        </div>
      </div>

      <div className="mt-10 text-xs text-gray-400">
        Secure login • Encrypted data • No spam
      </div>
    </div>
  </div>
</section>
  )
}

export default Register
