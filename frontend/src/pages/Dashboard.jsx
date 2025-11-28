import React, {useEffect, useState} from 'react'
import api from '../api'
import Nav from '../components/Nav'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { BookOpen, Award, FileText, Users, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';

import StatCard from '../components/StatCard';

const RecentActivityTable = ({ data }) => (
  <div className='card mt-6'>
    <h3 className='text-xl font-semibold mb-4 text-gray-800'>Recent Activity</h3>
    <div className="overflow-x-auto">
      <table className='w-full'>
        <thead>
          <tr className='text-left text-gray-600'>
            <th className='pb-3 font-semibold'>User</th>
            <th className='pb-3 font-semibold'>Action</th>
            <th className='pb-3 font-semibold'>Date</th>
            <th className='pb-3 font-semibold'>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((activity, index) => (
            <tr key={index} className='border-b border-gray-200 hover:bg-gray-100/50 transition-colors duration-200'>
              <td className='py-4'>{activity.user}</td>
              <td className='py-4'>{activity.action}</td>
              <td className='py-4 text-gray-500'>{activity.date}</td>
              <td className='py-4'>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${activity.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {activity.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);


export default function Dashboard(){
  const [summary,setSummary] = useState({})
  const [series,setSeries] = useState([])
  const [revenue, setRevenue] = useState({ value: '$12,540', trend: { direction: 'up', value: '15%' } });
  const [leads, setLeads] = useState({ value: '1,230', trend: { direction: 'down', value: '3%' } });
  const [recentActivity, setRecentActivity] = useState([
    { user: 'Alex', action: 'Uploaded new resource', date: '2025-11-24', status: 'Completed' },
    { user: 'Jordan', action: 'Updated certification', date: '2025-11-23', status: 'Completed' },
    { user: 'Taylor', action: 'Created new content', date: '2025-11-22', status: 'In Progress' },
    { user: 'Casey', action: 'Followed up on lead', date: '2025-11-21', status: 'Completed' },
  ]);


  useEffect(()=>{
    api.get('/dashboard').then(r=>setSummary(r.data)).catch(()=>{})
    api.get('/analytics').then(r=>{
      // transform to timeseries
      const groups = {}
      r.data.forEach(it=>{
        const day = it.created_at.split('T')[0]
        if (!groups[day]) groups[day] = {day}
        groups[day][it.event] = (groups[day][it.event]||0) + it.value
      });
      setSeries(Object.values(groups))
    }).catch(()=>{})
  },[])

  const handleCardClick = (cardName) => {
    console.log(`${cardName} card clicked!`);
    // Example navigation or action based on card click
    // if (cardName === "Resources") window.location.href = "/resources";
  };

  return (
    <div className='container'>
      <Nav/>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        <StatCard title="Revenue" value={revenue.value} icon={<DollarSign size={24}/>} trend={revenue.trend} color="blue" onClick={() => handleCardClick("Revenue")} />
        <StatCard title="Leads" value={leads.value} icon={<Users size={24}/>} trend={leads.trend} color="indigo" onClick={() => handleCardClick("Leads")} />
        <StatCard title="Resources" value={summary.resources} icon={<BookOpen size={24}/>} color="green" onClick={() => handleCardClick("Resources")} />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-8'>
        <StatCard title="Certifications" value={summary.certifications} icon={<Award size={24}/>} color="yellow" onClick={() => handleCardClick("Certifications")} />
        <StatCard title="Contents" value={summary.contents} icon={<FileText size={24}/>} color="purple" onClick={() => handleCardClick("Contents")} />
      </div>

      <div className='card mt-8'>
        <h3 className='text-2xl font-bold text-gray-800'>Traffic & Leads</h3>
        <div style={{height:400}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#9e9e9e" />
              <YAxis stroke="#9e9e9e" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(5px)',
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="visits" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} name="Visits" />
              <Line type="monotone" dataKey="leads" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} name="Leads" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <RecentActivityTable data={recentActivity} />
    </div>
  )
}
