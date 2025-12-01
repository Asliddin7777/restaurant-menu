import React from 'react'
export default function DishCard({item}) {
  return (
    <div className="card dish">
      {item.imageUrl ? <img src={item.imageUrl} alt={item.title}/> : <div style={{width:120,height:80,background:'#eee',borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center'}}>No Image</div>}
      <div style={{flex:1}}>
        <h4 style={{margin:'0 0 6px 0'}}>{item.title} — <span style={{color:'#1f7a8c'}}>{item.price}</span></h4>
        <div style={{color:'#666'}}>{item.description}</div>
      </div>
    </div>
  )
}
