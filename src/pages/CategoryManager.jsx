import React, { useState } from 'react'
import { useRestaurant } from '../context/RestaurantContext'
import { v4 as uuidv4 } from 'uuid'

export default function CategoryManager(){
  const { categories, setCategories } = useRestaurant()
  const [name, setName] = useState('')
  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState('')

  const add = () => {
    if(!name) return alert('Enter name')
    setCategories([...(categories||[]), {id:Date.now().toString(), name}])
    setName('')
  }
  const remove = (id) => {
    if(!confirm('Delete category?')) return
    setCategories((categories||[]).filter(c=>c.id!==id))
  }
  const startEdit = (c) => { setEditId(c.id); setEditName(c.name) }
  const saveEdit = () => {
    setCategories((categories||[]).map(c=> c.id===editId ? {...c,name:editName} : c))
    setEditId(null); setEditName('')
  }

  return (
    <div>
      <h3>Category Manager</h3>
      <div className="card">
        <div className="field">
          <label className="label">New Category</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
          <button className="button" onClick={add} style={{marginTop:8}}>Create</button>
        </div>
        <div>
          <h4>Existing</h4>
          {(categories||[]).map(c=>(
            <div key={c.id} style={{display:'flex',gap:8,alignItems:'center',marginBottom:6}}>
              {editId===c.id ? (
                <>
                  <input className="input" value={editName} onChange={e=>setEditName(e.target.value)} />
                  <button className="button" onClick={saveEdit}>Save</button>
                </>
              ) : (
                <>
                  <div style={{flex:1}}>{c.name}</div>
                  <button className="button" onClick={()=>startEdit(c)}>Edit</button>
                  <button className="button" onClick={()=>remove(c.id)} style={{background:'#c0392b'}}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
