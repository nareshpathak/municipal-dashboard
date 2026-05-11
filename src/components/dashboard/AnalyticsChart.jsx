import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'अप्रैल', amount: 10 },
  { name: 'मई', amount: 5 },
  { name: 'जून', amount: 12 },
  { name: 'जुलाई', amount: 15 },
  { name: 'अगस्त', amount: 18 },
  { name: 'सितंबर', amount: 10 },
  { name: 'अक्टूबर', amount: 14 },
  { name: 'नवंबर', amount: 19 },
  { name: 'दिसंबर', amount: 20 },
  { name: 'जनवरी', amount: 25 },
  { name: 'फरवरी', amount: 0 },
  { name: 'मार्च', amount: 0 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-border p-3 rounded-lg shadow-lg">
        <p className="font-semibold text-text-primary mb-1">{label}</p>
        <p className="text-accent-blue font-bold">
          ₹ {payload[0].value} लाख
        </p>
      </div>
    );
  }
  return null;
};

export default function AnalyticsChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-border h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-text-primary">कर संग्रह रिपोर्ट (वर्तमान वित्तीय वर्ष)</h3>
        <div className="flex items-center text-sm">
          <span className="w-3 h-3 bg-[#38BDF8] rounded-sm mr-2"></span>
          <span className="text-text-secondary">राशि (₹)</span>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
            barSize={16}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickFormatter={(value) => `₹${value} लाख`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F4F6' }} />
            <Bar dataKey="amount" fill="#38BDF8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
