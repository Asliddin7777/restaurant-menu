import React from 'react'
import { useRestaurant } from '../context/RestaurantContext'
export default function Footer(){
  const { restaurant } = useRestaurant()
  return (
    <div className="footer card">
      <div>{restaurant?.address} · {restaurant?.phone} · {restaurant?.instagram}</div>
    </div>
  )
}
