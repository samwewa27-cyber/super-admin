// ProjectStatusChart Component - Donut chart showing project status

'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

interface ProjectStatusData {
  name: string;
  value: number;
  percentage: number;
}

interface ProjectStatusChartProps {
  data: ProjectStatusData[];
  total: number;
}

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#6b7280'];

export default function ProjectStatusChart({ data, total }: ProjectStatusChartProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Project Status</h2>
      <div className="flex items-center justify-center">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `${value} projects`}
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
            <span className="text-3xl font-bold text-gray-900">{total}</span>
            <span className="text-gray-500 text-sm block">Total Projects</span>
          </p>
          <div className="mt-4 space-y-2">
            {data.map((item, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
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
