import React, {useState} from 'react'
import { setToken } from '../utils/auth'
import api from '../api'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err,setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    setErr('')
    try {
      const res = await api.post('/auth/login', {email, password})
      setToken(res.data.token)
      window.location = '/'
    } catch (error) {
      setErr(error.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',background:'#f3f4f6'}}>
      <div style={{width:400}}>
        <div className='card'>
          <h2 style={{marginBottom: 20, textAlign: 'center'}}>OohOkay Admin Login</h2>
          <form onSubmit={submit}>
            <div style={{marginTop:12}}>
              <label>Email</label>
              <input 
                className='input' 
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{width:'100%',padding:10,borderRadius:6,marginTop:6, border: '1px solid #ddd'}}
                placeholder="admin@oohokay.com"
              />
            </div>
            <div style={{marginTop:12}}>
              <label>Password</label>
              <input 
                type='password' 
                className='input' 
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{width:'100%',padding:10,borderRadius:6,marginTop:6, border: '1px solid #ddd'}}
                placeholder="Password123!"
              />
            </div>
            <div style={{marginTop:24}}>
              <button 
                className='btn btn-primary' 
                type='submit' 
                style={{width: '100%', padding: 12}}
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </div>
            {err && <div style={{color:'red', marginTop: 12, textAlign: 'center'}}>{err}</div>}
          </form>
        </div>
      </div>
    </div>
  )
}
