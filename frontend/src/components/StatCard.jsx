import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const StatCard = ({ title, value, icon, trend, color, onClick }) => {
  return (
    <div
      className={`card hover:scale-105 transition-all duration-300 ease-in-out flex flex-col justify-between cursor-pointer border-l-4 border-${color}-500 bg-white`}
      onClick={onClick}
      style={{
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        borderRadius: '16px'
      }}
      onMouseOver={e => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)';
      }}
      onMouseOut={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
      }}
    >
      <div className='flex justify-between items-start mb-4'>
        <div>
            <h3 className='text-sm font-bold text-gray-500 uppercase tracking-wider'>{title}</h3>
            <p className='text-3xl font-extrabold text-gray-800 mt-1'>{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-${color}-50 text-${color}-600 shadow-sm`}>
          {icon}
        </div>
      </div>
      
      {trend && (
        <div className='flex items-center text-sm font-medium'>
          <span className={`flex items-center ${trend.direction === 'up' ? 'text-green-500' : 'text-red-500'} bg-${trend.direction === 'up' ? 'green' : 'red'}-50 px-2 py-1 rounded-md`}>
            {trend.direction === 'up' ? <ArrowUp size={14} className="mr-1" /> : <ArrowDown size={14} className="mr-1" />}
            {trend.value}
          </span>
          <span className='ml-2 text-gray-400'>vs last month</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
