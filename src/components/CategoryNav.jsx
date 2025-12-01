import React from 'react'
import { useRestaurant } from '../context/RestaurantContext'
export default function CategoryNav({onSelect, selected}) {
  const { categories } = useRestaurant()
  return (
    <div className="nav">
      <div className={`category-pill ${!selected ? 'active' : ''}`} onClick={()=>onSelect(null)}>All</div>
      {categories?.map(c => (
        <div key={c.id} className="category-pill" onClick={()=>onSelect(c.id)}>{c.name}</div>
      ))}
    </div>
  )
}
