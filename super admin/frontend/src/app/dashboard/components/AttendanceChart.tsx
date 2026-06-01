// AttendanceChart Component - Donut chart for today's attendance

'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface AttendanceChartProps {
  present: number;
  absent: number;
  late: number;
  onLeave: number;
}

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#8b5cf6'];

export default function AttendanceChart({ 
  present, 
  absent, 
  late, 
  onLeave 
}: AttendanceChartProps) {
  const data = [
    { name: 'Present', value: present },
    { name: 'Absent', value: absent },
    { name: 'Late', value: late },
    { name: 'On Leave', value: onLeave }
  ];

  const total = present + absent + late + onLeave;

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Attendance</h2>
      <div className="flex items-center justify-center">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `${value} employees`}
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="ml-4">
          <p className="text-center">
            <span className="text-3xl font-bold text-gray-900">{present}</span>
            <span className="text-gray-500 text-sm block">Present</span>
          </p>
          <div className="mt-4 space-y-2">
            {data.map((item, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-xs text-gray-600">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
