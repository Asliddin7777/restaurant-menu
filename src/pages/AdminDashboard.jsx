import React, { useState } from 'react'
import RestaurantSettings from './RestaurantSettings'
import CategoryManager from './CategoryManager'
import MenuItemManager from './MenuItemManager'

export default function AdminDashboard(){
  const [section, setSection] = useState('settings')
  return (
    <div className="admin-grid">
      <div className="sidebar card">
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          <button className="button" onClick={()=>setSection('settings')}>Settings</button>
          <button className="button" onClick={()=>setSection('categories')}>Categories</button>
          <button className="button" onClick={()=>setSection('items')}>Menu Items</button>
        </div>
      </div>
      <div>
        {section === 'settings' && <RestaurantSettings />}
        {section === 'categories' && <CategoryManager />}
        {section === 'items' && <MenuItemManager />}
      </div>
    </div>
  )
}
