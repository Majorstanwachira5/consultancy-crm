import React, {useEffect, useState} from 'react'
import api from '../api'
import Nav from '../components/Nav'

export default function Certifications(){
  const [list,setList] = useState([])
  const [form,setForm] = useState({title:'',body:'',issued_by:'',valid_until:''})

  useEffect(()=> load(),[])
  function load(){ api.get('/certifications').then(r=>setList(r.data)).catch(()=>{}) }

  function save(){ api.post('/certifications', form).then(()=>{ setForm({title:'',body:'',issued_by:'',valid_until:''}); load() }) }

  return (
    <div className='container'>
      <Nav/>
      <div className='card'>
        <h3>Certifications</h3>
        <div style={{display:'flex',gap:12}}>
          <div style={{flex:1}}>
            <input placeholder='Title' value={form.title} onChange={e=>setForm({...form,title:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <input placeholder='Issued By' value={form.issued_by} onChange={e=>setForm({...form,issued_by:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <input placeholder='Valid Until (YYYY-MM-DD)' value={form.valid_until} onChange={e=>setForm({...form,valid_until:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <textarea placeholder='Body' value={form.body} onChange={e=>setForm({...form,body:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}}/>
            <button className='btn' onClick={save}>Add Certification</button>
          </div>
          <div style={{flex:1}}>
            <table>
              <thead><tr><th>Title</th><th>Issued By</th><th>Valid Until</th></tr></thead>
              <tbody>
                {list.map(r=>(
                  <tr key={r.id}>
                    <td>{r.title}</td>
                    <td>{r.issued_by}</td>
                    <td>{r.valid_until}</td>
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
