import React, { useState } from 'react'
import { useRestaurant } from '../context/RestaurantContext'

export default function MenuItemManager(){
  const { items, setItems, categories } = useRestaurant()
  const [form, setForm] = useState({title:'',description:'',price:'',categoryId:categories?.[0]?.id||''})

  const onFile = (e) => {
    const f = e.target.files[0]; if(!f) return
    const reader = new FileReader()
    reader.onload = () => setForm({...form, imageUrl: reader.result})
    reader.readAsDataURL(f)
  }
  const add = () => {
    if(!form.title) return alert('Enter title')
    setItems([...(items||[]), {...form, id:Date.now().toString()}])
    setForm({title:'',description:'',price:'',categoryId:categories?.[0]?.id||''})
  }
  const remove = (id) => {
    if(!confirm('Delete item?')) return
    setItems((items||[]).filter(i=>i.id!==id))
  }

  return (
    <div>
      <h3>Menu Item Manager</h3>
      <div className="card">
        <div className="field">
          <label className="label">Title</label>
          <input className="input" value={form.title||''} onChange={e=>setForm({...form,title:e.target.value})} />
        </div>
        <div className="field">
          <label className="label">Description</label>
          <textarea className="input" value={form.description||''} onChange={e=>setForm({...form,description:e.target.value})} />
        </div>
        <div className="field">
          <label className="label">Price</label>
          <input className="input" value={form.price||''} onChange={e=>setForm({...form,price:e.target.value})} />
        </div>
        <div className="field">
          <label className="label">Category</label>
          <select className="input" value={form.categoryId||''} onChange={e=>setForm({...form,categoryId:e.target.value})}>
            {(categories||[]).map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label className="label">Image (local preview)</label>
          <input type="file" accept="image/*" onChange={onFile} />
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="button" onClick={add}>Create Item</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <h4>Existing Items</h4>
        {(items||[]).map(it=>(
          <div key={it.id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <div>
              <strong>{it.title}</strong> — {it.price} <div style={{color:'#666'}}>{it.description}</div>
            </div>
            <div style={{display:'flex',gap:8}}>
              <button className="button" onClick={()=>navigator.clipboard.writeText(JSON.stringify(it))}>Copy</button>
              <button className="button" onClick={()=>remove(it.id)} style={{background:'#c0392b'}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
