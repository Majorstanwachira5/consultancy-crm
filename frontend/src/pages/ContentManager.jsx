import React, {useEffect, useState} from 'react'
import api from '../api'
import Nav from '../components/Nav'

export default function ContentManager(){
  const [list,setList] = useState([])
  const [form,setForm] = useState({title:'',slug:'',body:'',status:'draft'})

  useEffect(()=> load(),[])
  function load(){ api.get('/contents').then(r=>setList(r.data)).catch(()=>{}) }

  function save(){ api.post('/contents', form).then(()=>{ setForm({title:'',slug:'',body:'',status:'draft'}); load() }) }

  return (
    <div className='container'>
      <Nav/>
      <div className='card'>
        <h3>Content Management</h3>
        <div style={{display:'flex',gap:12}}>
          <div style={{flex:1}}>
            <input placeholder='Title' value={form.title} onChange={e=>setForm({...form,title:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <input placeholder='Slug' value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}>
              <option value='draft'>Draft</option>
              <option value='published'>Published</option>
            </select>
            <textarea placeholder='Body' value={form.body} onChange={e=>setForm({...form,body:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <button className='btn' onClick={save}>Create</button>
          </div>
          <div style={{flex:1}}>
            <table>
              <thead><tr><th>Title</th><th>Status</th><th>Updated</th></tr></thead>
              <tbody>
                {list.map(r=>(
                  <tr key={r.id}>
                    <td>{r.title}</td>
                    <td>{r.status}</td>
                    <td>{new Date(r.updated_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
