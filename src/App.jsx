import React from 'react'
import Top10List from './components/Top10List'

// Load any assets placed in `src/brands/` (Vite)
const assets = import.meta.glob('./brands/*.{png,jpg,jpeg}', { eager: true, as: 'url' })
const headerImg = assets['./brands/mattress.png'] || assets['./brands/mattress.jpg'] || 'https://images.unsplash.com/photo-1582719478250-6f36a4d3f4ee?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <div className="bg-amber-100 rounded-lg p-8 flex items-center justify-between">
            <div>
              <div className="text-4xl font-extrabold text-yellow-700">Top 10 <span className="text-black">Best Mattresses</span></div>
              <p className="text-gray-600 mt-2">You will spend a third of your life on a mattress. MattressVerdict is here to help.</p>
            </div>
            <img src={headerImg} alt="mattress" className="w-48 h-28 object-cover rounded"/>
          </div>
        </header>

        <Top10List />

        <section className="mt-8 p-6 border-2 border-blue-400 rounded-lg bg-white">
          <h2 className="text-2xl font-bold text-center mb-4">Our Top Choice</h2>
          <Top10List singleTop />
        </section>

      </div>
    </div>
  )
}
