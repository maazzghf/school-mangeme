import React from 'react'
import { Input } from '../components/ui/input'

function Login() {
  return (
    <section class="min-h-screen flex items-center justify-center bg-gray-50">
  <div class="max-w-5xl w-full mx-auto grid gap-10 md:grid-cols-2 bg-white rounded-3xl shadow-sm border px-6 py-10 md:px-10">
    <div class="flex flex-col justify-center">
      <a href="/" class="flex items-center gap-2 mb-6">
        <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white font-semibold">
          T
        </span>
        <span class="text-xl font-semibold tracking-tight">School Trd</span>
      </a>

      <h1 class="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
        Welcome back
      </h1>
      <p class="text-sm text-gray-600 mb-6">
        Login to your account to continue shopping and track your orders.
      </p>

      <form class="space-y-4">
        <div class="space-y-1">
          <label class="text-sm font-medium text-gray-800">Email</label>
            <Input 
                placeholder='you@example.com' 
                type='email' 
                className='w-full rounded-xl px-3 py-2.5 outline-none'
            />
        </div>

        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <label class="text-sm font-medium text-gray-800">Password</label>
            <a href="#" class="text-xs text-gray-500 hover:text-black">
              Forgot password?
            </a>
          </div>
            <Input 
                placeholder='••••••••' 
                type='password' 
                className='w-full rounded-xl px-3 py-2.5 outline-none'
            />
            {/* <p className='text-red-600 text-xs'>input error</p> */}
        </div>

        <button
          type="submit"
          class="w-full rounded-xl bg-black py-2.5 text-sm font-medium text-white hover:bg-gray-900 cursor-pointer"
        >
          Login
        </button>

        <button
          type="button"
          class="w-full rounded-xl border py-2.5 text-sm font-medium text-gray-800 hover:border-black flex items-center justify-center gap-2"
        >
          <span class="i-lucide-lucide icon-google h-4 w-4"></span>
          Continue with Google
        </button>
      </form>

      <p class="mt-4 text-xs text-gray-600">
        Don't have an account?
        <a href="#" class="font-medium text-gray-900 hover:underline">
          Create an account
        </a>
      </p>
    </div>

    <div class="hidden md:flex flex-col justify-between rounded-2xl bg-black px-7 py-8 text-white">
      <div>
        <h2 class="text-2xl font-semibold mb-2">
          Elevate your shopping experience
        </h2>
        <p class="text-sm text-gray-300">
          Save your favorites, track orders in real-time, and unlock exclusive discounts tailored just for you.
        </p>
      </div>

      <div class="mt-8 space-y-3 text-sm">
        <div class="flex items-center gap-3">
          <span class="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs">
            1
          </span>
          <p>Get personalized product recommendations.</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs">
            2
          </span>
          <p>Access your order history anytime.</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs">
            3
          </span>
          <p>Enjoy faster checkout with saved details.</p>
        </div>
      </div>

      <div class="mt-10 text-xs text-gray-400">
        Secure login • Encrypted data • No spam
      </div>
    </div>
  </div>
</section>

  )
}

export default Login
