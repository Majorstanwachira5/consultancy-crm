import React from 'react'
import { Link } from 'react-router-dom'
import { logout } from '../utils/auth'

export default function Nav(){
  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
  }

  const linkHoverStyle = {
    ...linkStyle,
    backgroundColor: '#4a5568'
  }

  return (
    <div style={{backgroundColor:'#2d3748',color:'white',padding:'12px 24px',borderRadius:8,display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <h2>OohOkay Admin</h2>
        <Link to="/" style={linkStyle} onMouseOver={e => e.target.style.backgroundColor = linkHoverStyle.backgroundColor} onMouseOut={e => e.target.style.backgroundColor = ''}>Dashboard</Link>
        <Link to="/content" style={linkStyle} onMouseOver={e => e.target.style.backgroundColor = linkHoverStyle.backgroundColor} onMouseOut={e => e.target.style.backgroundColor = ''}>Content</Link>
        <Link to="/resources" style={linkStyle} onMouseOver={e => e.target.style.backgroundColor = linkHoverStyle.backgroundColor} onMouseOut={e => e.target.style.backgroundColor = ''}>Resources</Link>
        <Link to="/certifications" style={linkStyle} onMouseOver={e => e.target.style.backgroundColor = linkHoverStyle.backgroundColor} onMouseOut={e => e.target.style.backgroundColor = ''}>Certifications</Link>
        <Link to="/analytics" style={linkStyle} onMouseOver={e => e.target.style.backgroundColor = linkHoverStyle.backgroundColor} onMouseOut={e => e.target.style.backgroundColor = ''}>Analytics</Link>
      </div>
      <div>
        <button className='btn' onClick={logout}>Logout</button>
      </div>
    </div>
  )
}
