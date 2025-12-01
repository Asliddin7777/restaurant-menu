import React, { useState, useEffect } from 'react'
import { useRestaurant } from '../context/RestaurantContext'

export default function RestaurantSettings(){
  const { restaurant, setRestaurant, saveAll } = useRestaurant()
  const [form, setForm] = useState(restaurant || {})

  useEffect(()=> setForm(restaurant || {}), [restaurant])

  const onFile = (e) => {
    const f = e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = () => setForm({...form, logoUrl: reader.result})
    reader.readAsDataURL(f)
  }

  const save = () => {
    setRestaurant(form)
    alert('Saved to app state (also stored in localStorage). Use "Export JSON" to download current data.')
  }

  const exportJson = () => {
    const data = saveAll()
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'restaurant-data.json'; a.click()
    URL.revokeObjectURL(url)
  }

  if(!form) return <div>Loading...</div>

  return (
    <div>
      <h3>Restaurant Settings</h3>
      <div className="card">
        <div className="field">
          <label className="label">Logo (local preview)</label>
          <input type="file" accept="image/*" onChange={onFile} />
        </div>
        <div className="field">
          <label className="label">Name</label>
          <input className="input" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} />
        </div>
        <div className="field">
          <label className="label">Subtext</label>
          <input className="input" value={form.subtext||''} onChange={e=>setForm({...form,subtext:e.target.value})} />
        </div>
        <div className="field">
          <label className="label">Phone</label>
          <input className="input" value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})} />
        </div>
        <div className="field">
          <label className="label">Address</label>
          <input className="input" value={form.address||''} onChange={e=>setForm({...form,address:e.target.value})} />
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="button" onClick={save}>Save</button>
          <button className="button" onClick={exportJson} style={{background:'#444'}}>Export JSON</button>
        </div>
      </div>
    </div>
  )
}
