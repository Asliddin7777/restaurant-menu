import React from 'react'
import { useRestaurant } from '../context/RestaurantContext'
export default function Header(){
  const { restaurant } = useRestaurant()
  return (
    <div className="card header">
      <div className="logo">
        {restaurant && restaurant.logoUrl ? <img src={restaurant.logoUrl} alt="logo" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:6}}/> : 'Logo'}
      </div>
      <div>
        <h3 style={{margin:0}}>{restaurant?.name}</h3>
        <div style={{color:'#666'}}>{restaurant?.subtext}</div>
      </div>
      <div className="space" />
    </div>
  )
}
