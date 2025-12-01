import React, { useState } from 'react'
import PublicMenu from './pages/PublicMenu'
import AdminDashboard from './pages/AdminDashboard'

export default function App(){
  const [view, setView] = useState('public')
  return (
    <div>
      <div style={{background:'#fff',borderBottom:'1px solid #eee'}}>
        <div className="container" style={{display:'flex',alignItems:'center',gap:12,padding:'12px 0'}}>
          <h2 style={{margin:0}}>Restaurant Menu</h2>
          <div className="space" />
          <div className="row">
            <button className="button" onClick={() => setView('public')} style={{marginRight:8}}>Public</button>
            <button className="button" onClick={() => setView('admin')}>Admin</button>
          </div>
        </div>
      </div>
      <div className="container" style={{paddingTop:18}}>
        {view === 'public' ? <PublicMenu /> : <AdminDashboard />}
      </div>
    </div>
  )
}
