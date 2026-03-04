import React from 'react'

function Home() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
        {/* Text */}
        <div>
          <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 mb-4">
            New • Best deals today
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Shop smart, live better.
          </h1>
          <p className="text-gray-600 mb-6">
            Discover quality products, fast delivery, and secure checkout in one modern ecommerce experience.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="inline-flex items-center rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition">
              Start shopping
            </button>
            <button className="text-sm font-semibold text-gray-900 hover:text-gray-700">
              Browse categories
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
            <div>✓ Free shipping over $50</div>
            <div>✓ 24/7 support</div>
          </div>
        </div>

        {/* Image / card */}
        <div className="relative">
          <div className="rounded-3xl bg-white shadow-xl p-6 md:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-14 w-14 rounded-2xl bg-gray-100" />
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Wireless Headphones
                </p>
                <p className="text-xs text-gray-500">Popular product</p>
              </div>
              <span className="ml-auto rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                -30%
              </span>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                  Price
                </p>
                <p className="text-2xl font-bold text-gray-900">$79.99</p>
                <p className="text-xs text-gray-400 line-through">$119.99</p>
              </div>
              <button className="rounded-full bg-gray-900 px-5 py-2 text-xs font-semibold text-white hover:bg-gray-800 transition">
                Add to cart
              </button>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 rounded-2xl bg-yellow-400 px-4 py-2 text-xs font-semibold text-gray-900 shadow-lg">
            4.8 ★ Rated by 2k+ shoppers
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
