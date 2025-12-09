import React from 'react'

// Preload all images from src/brands (png/jpg/jpeg) as URLs (Vite)
const images = import.meta.glob('../brands/*.{png,jpg,jpeg}', { eager: true, as: 'url' });


function Score({score}) {
  return (
    <div className="flex flex-col items-center">
      <div className="circle-score">
        <div className="text-2xl font-bold text-blue">{score}</div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-500 font-medium">Outstanding</div>
      </div>
      <button className="mt-4 bg-blue text-white px-6 py-2 rounded-lg font-semibold shadow-card text-base">CHECK PRICE »</button>
    </div>
  );
}

export default function ItemCard({ item }) {
  return (
    <div className="card p-6 flex items-center relative">
      <div className="w-14 flex-shrink-0 flex items-center justify-center">
        <div className="rank-num">{item.id}</div>
      </div>

      <div className="flex items-center gap-8 flex-1 px-4">
        <div className="w-32 h-24 rounded-xl overflow-hidden border bg-gray-50 flex items-center justify-center">
          {(() => {
            const fileName = `${item.name.toLowerCase().replace(/\s+/g, '')}.png`;
            const key = `../brands/${fileName}`;
            const src = images[key] || `https://via.placeholder.com/160x90?text=${encodeURIComponent(item.name)}`;
            return (
              <img
                alt={item.name}
                src={src}
                onError={e => { e.target.onerror = null; e.target.src = `https://via.placeholder.com/160x90?text=${encodeURIComponent(item.name)}`; }}
                className="object-cover w-full h-full"
              />
            );
          })()}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-bold text-blue">{item.name}</h3>
            {item.tag && <div className="badge">{item.tag}</div>}
          </div>
          <p className="text-base text-gray-700 mt-2 font-medium">{item.subtitle}</p>
          <ul className="mt-3 text-sm text-gray-500 space-y-1">
            <li>✓ Luxury hybrid construction</li>
            <li>✓ 365-Night Sleep trial & free Shipping</li>
            <li>✓ Lifetime warranty</li>
          </ul>
          <a className="text-blue text-sm inline-block mt-2 font-semibold">Full Review »</a>
        </div>
      </div>

      <div className="w-48 flex-shrink-0 flex flex-col items-center justify-center">
        <Score score={item.score} />
      </div>
    </div>
  );
}
