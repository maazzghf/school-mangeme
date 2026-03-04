import React from 'react'

function Footer() {
  return (
    <footer className="w-full border-t bg-white mt-16">
  <div className="max-w-6xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-3">

    <div>
      <a href="/" className="flex items-center gap-2 mb-4">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white font-semibold">
          T
        </span>
        <span className="text-xl font-semibold tracking-tight">Tulos</span>
      </a>
      <p className="text-sm text-gray-600">
        Discover curated furniture collections at Tulos, blending style and comfort to elevate your living spaces.
      </p>
      <div className="mt-4 flex gap-3 text-gray-500">
        <a href="#" className="hover:text-black text-sm">YT</a>
        <a href="#" className="hover:text-black text-sm">FB</a>
        <a href="#" className="hover:text-black text-sm">IG</a>
        <a href="#" className="hover:text-black text-sm">X</a>
      </div>
    </div>


    <div className="grid grid-cols-2 gap-8 text-sm">
      <div>
        <h3 className="mb-3 font-semibold text-gray-900">Quick Links</h3>
        <ul className="space-y-2 text-gray-600">
          <li><a href="#" className="hover:text-black">About us</a></li>
          <li><a href="#" className="hover:text-black">Contact us</a></li>
          <li><a href="#" className="hover:text-black">Terms &amp; Conditions</a></li>
          <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-black">FAQs</a></li>
        </ul>
      </div>
      <div>
        <h3 className="mb-3 font-semibold text-gray-900">Categories</h3>
        <ul className="space-y-2 text-gray-600">
          <li><a href="#" className="hover:text-black">Men's Fashion</a></li>
          <li><a href="#" className="hover:text-black">Women's Fashion</a></li>
          <li><a href="#" className="hover:text-black">Kids corner</a></li>
          <li><a href="#" className="hover:text-black">Tshirt</a></li>
          <li><a href="#" className="hover:text-black">Accessories</a></li>
          <li><a href="#" className="hover:text-black">Household</a></li>
          <li><a href="#" className="hover:text-black">Others</a></li>
        </ul>
      </div>
    </div>


    <div className="text-sm">
      <h3 className="mb-3 font-semibold text-gray-900">Newsletter</h3>
      <p className="text-gray-600 mb-4">
        Subscribe to our newsletter to receive updates and exclusive offers.
      </p>
      <form className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="w-full rounded-full border px-4 py-2 text-sm outline-none focus:border-black"
        />
        <button
          type="submit"
          className="rounded-full bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-900"
        >
          Subscribe
        </button>
      </form>
    </div>
  </div>


  <div className="border-t">
    <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col items-center justify-between gap-2 text-xs text-gray-500 sm:flex-row">
      <p>© 2026 reactbd. All rights reserved.</p>
    </div>
  </div>
</footer>

  )
}

export default Footer
