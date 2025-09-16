import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Card from './Card';
import { chartData } from '../data/mockData';

const AnalyticsCharts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Route Efficiency Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Route Efficiency Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData.routeEfficiency}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }} 
            />
            <Line 
              type="monotone" 
              dataKey="efficiency" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Job Type Distribution */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Job Type Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={chartData.jobTypes}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.jobTypes.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-4 mt-4">
          {chartData.jobTypes.map((item) => (
            <div key={item.name} className="flex items-center">
              <div 
                className="w-3 h-3 rounded mr-2" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-textSecondary">{item.name}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Monthly Revenue */}
      <Card className="p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Monthly Revenue & Jobs</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData.monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }} 
            />
            <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default AnalyticsCharts;