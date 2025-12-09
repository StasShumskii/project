import React from 'react'
import ItemCard from './ItemCard'

const sample = Array.from({length:10}).map((_, i)=>({
  id: i+1,
  name: ['DreamCloud','Nectar','Saatva','Helix','Brooklyn','Nectar Hybrid','Bear','Nolah','Siena','Cocoon'][i],
  subtitle: 'Hybrid memory with long lasting support',
  score: (9.9 - i*0.1).toFixed(1),
  tag: i===0? 'Best Overall': i===1? 'Best Value' : i===2? 'Best Luxury' : null,
}))

export default function Top10List({singleTop=false}){
  const items = singleTop ? [sample[0]] : sample
  return (
    <div className="space-y-6">
      {items.map(item => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}
