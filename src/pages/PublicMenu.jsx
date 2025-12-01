import React, { useState } from 'react'
import Header from '../components/Header'
import CategoryNav from '../components/CategoryNav'
import DishCard from '../components/DishCard'
import Footer from '../components/Footer'
import { useRestaurant } from '../context/RestaurantContext'

export default function PublicMenu(){
  const { items, categories } = useRestaurant()
  const [selected, setSelected] = useState(null)
  const filtered = selected ? items.filter(i=>i.categoryId===selected) : items

  return (
    <div>
      <Header />
      <h3 style={{marginTop:12}}>Menu</h3>
      <CategoryNav onSelect={setSelected} selected={selected} />
      <div className="menu-grid">
        {categories?.map(cat => (
          <div key={cat.id}>
            <h4>{cat.name}</h4>
            {filtered.filter(i=>i.categoryId===cat.id).map(it=> <DishCard key={it.id} item={it} />)}
          </div>
        ))}
      </div>
      <Footer />
    </div>
  )
}
