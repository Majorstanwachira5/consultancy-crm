import React, {useEffect, useState} from 'react'
import api from '../api'
import Nav from '../components/Nav'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function AnalyticsPage(){
  const [series,setSeries] = useState([])

  useEffect(()=> {
    api.get('/analytics').then(r=>{
      const groups = {}
      r.data.forEach(it=>{
        const day = it.created_at.split('T')[0]
        if (!groups[day]) groups[day] = {day}
        groups[day][it.event] = (groups[day][it.event]||0) + it.value
      });
      setSeries(Object.values(groups))
    }).catch(()=>{})
  },[])

  return (
    <div className='container'>
      <Nav/>
      <div className='card'>
        <h3>Analytics</h3>
        <div style={{height:360}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="visits" />
              <Bar dataKey="leads" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
