import React, { createContext, useContext, useEffect, useState } from 'react'

const RestaurantContext = createContext()
export function useRestaurant(){ return useContext(RestaurantContext) }

const fetchJson = async (url, fallback) => {
  try {
    const res = await fetch(url)
    if(!res.ok) return fallback
    return await res.json()
  } catch(e){
    return fallback
  }
}

export function RestaurantProvider({children}){
  const [restaurant, setRestaurant] = useState(null)
  const [categories, setCategories] = useState([])
  const [items, setItems] = useState([])

  useEffect(() => {
    (async ()=>{
      const r = await fetchJson('/data/restaurant.json', {name:'My Restaurant', subtext:'Authentic Uzbek Cuisine', logoUrl:'', phone:'', address:'', instagram:'', telegram:''})
      const c = await fetchJson('/data/categories.json', [{id:'1',name:'Main Course'},{id:'2',name:'Drinks'}])
      const it = await fetchJson('/data/items.json', [{id:'1',categoryId:'1',title:'Osh',description:'Beef pilaf',price:35000,imageUrl:''}])
      setRestaurant(r)
      setCategories(c)
      setItems(it)
    })()
  },[])

  // helpers to persist to localStorage (temporary)
  useEffect(() => {
    if(restaurant) localStorage.setItem('rm_restaurant', JSON.stringify(restaurant))
  },[restaurant])
  useEffect(() => {
    localStorage.setItem('rm_categories', JSON.stringify(categories))
  },[categories])
  useEffect(() => {
    localStorage.setItem('rm_items', JSON.stringify(items))
  },[items])

  const saveAll = () => {
    // return current data as object (for download)
    return { restaurant, categories, items }
  }

  return <RestaurantContext.Provider value={{
    restaurant, setRestaurant,
    categories, setCategories,
    items, setItems,
    saveAll
  }}>{children}</RestaurantContext.Provider>
}
