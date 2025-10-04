import React from "react";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <header className="bg-black border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 flex items-center justify-center text-black font-bold">DH</div>
            <div>
              <h1 className="text-lg font-semibold">Dosa House</h1>
              <p className="text-xs text-gray-400">Authentic • Fresh • Fast</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#menu" className="hover:text-red-500">Menu</a>
            <a href="#about" className="hover:text-red-500">About</a>
            <a href="#contact" className="hover:text-red-500">Contact</a>
            <button className="ml-4 rounded-md px-4 py-2 bg-red-700 text-white text-sm shadow-sm hover:opacity-95">Order</button>
          </nav>

          <div className="md:hidden">
            <button aria-label="Open menu" className="p-2 rounded-md border border-gray-700">
              ☰
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.section initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-yellow-400">
              Welcome to Dosa House
            </h2>
            <p className="mt-4 text-gray-300 max-w-xl">
              Classic South Indian dosas made fresh to order. Perfect for dine-in, takeout, and catering. Proudly serving bold flavors in a warm, modern space.
            </p>

            <div className="mt-8 flex gap-4">
              <a className="inline-block rounded-md px-6 py-3 bg-red-700 text-white font-medium shadow hover:opacity-95" href="#contact">Reserve a table</a>
              <a className="inline-block rounded-md px-6 py-3 border border-gray-700 bg-black text-yellow-400 font-medium" href="#menu">View menu</a>
            </div>

            <div className="mt-6 text-sm text-gray-400">Call us: (555) 123-4567 • Open daily 10am–10pm</div>
          </motion.section>

          <motion.figure className="w-full rounded-xl bg-gray-900 shadow-md p-6" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <div className="h-64 md:h-56 flex flex-col border rounded-lg overflow-hidden border-gray-800">
              <div className="h-10 bg-gray-800 flex items-center px-4 text-xs text-gray-400">Gallery</div>
              <div className="flex-1 p-4 bg-gradient-to-b from-gray-900 to-black">
                <div className="h-3 bg-gray-800 rounded w-3/12 mb-4"></div>
                <div className="h-4 bg-gray-800 rounded w-10/12 mb-3"></div>
                <div className="h-3 bg-gray-800 rounded w-8/12 mb-2"></div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="h-20 bg-gray-800 rounded"></div>
                  <div className="h-20 bg-gray-800 rounded"></div>
                </div>
              </div>
            </div>
          </motion.figure>
        </div>

        <section id="menu" className="mt-16">
          <h3 className="text-2xl font-semibold text-yellow-400">Popular Dosas</h3>
          <p className="mt-2 text-gray-300 max-w-2xl">Handmade, crisp dosas with classic and innovative fillings.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {title: 'Masala Dosa', desc: 'Potato masala, chutney, and sambar.'},
              {title: 'Paneer Dosa', desc: 'Spiced paneer and peppers.'},
              {title: 'Cheese Dosa', desc: 'Melty cheese and herbs.'},
            ].map((f, i) => (
              <article key={i} className="bg-gray-900 p-5 rounded-lg shadow-sm border border-gray-800">
                <h4 className="font-semibold text-yellow-300">{f.title}</h4>
                <p className="mt-2 text-sm text-gray-400">{f.desc}</p>
                <div className="mt-3 font-bold text-yellow-300"> $6.99</div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mt-16">
          <h3 className="text-2xl font-semibold text-yellow-400">About Dosa House</h3>
          <p className="mt-2 text-gray-300 max-w-2xl">Dosa House was founded with a simple mission: bring authentic South Indian flavors to the neighborhood using fresh ingredients and traditional techniques.</p>
        </section>

        <section id="contact" className="mt-16 mb-24">
          <h3 className="text-2xl font-semibold text-yellow-400">Contact & Catering</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-800">
              <form onSubmit={(e) => e.preventDefault()}>
                <label className="block text-sm font-medium text-gray-300">Name</label>
                <input className="mt-2 w-full rounded-md border border-gray-700 bg-black px-3 py-2 text-white" placeholder="Your name" />
                <label className="block text-sm font-medium mt-4 text-gray-300">Email</label>
                <input className="mt-2 w-full rounded-md border border-gray-700 bg-black px-3 py-2 text-white" placeholder="you@example.com" />
                <label className="block text-sm font-medium mt-4 text-gray-300">Message</label>
                <textarea className="mt-2 w-full rounded-md border border-gray-700 bg-black px-3 py-2 h-28 text-white" placeholder="How can we help?" />
                <div className="mt-4">
                  <button className="rounded-md px-4 py-2 bg-red-700 text-white">Send message</button>
                </div>
              </form>
            </div>

            <div className="flex flex-col justify-center p-6 text-gray-300">
              <p className="text-sm">Email: hello@dosahouse.com</p>
              <div className="mt-4 text-sm">Address — 123 Main St, Your City</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <div>© {new Date().getFullYear()} Dosa House — Built with ❤️</div>
          <div className="mt-3 md:mt-0">Privacy • Terms</div>
        </div>
      </footer>
    </div>
  );
}
