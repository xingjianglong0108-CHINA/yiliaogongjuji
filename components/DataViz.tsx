
import React from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { ChartDataPoint } from '../types';

const data: ChartDataPoint[] = Array.from({ length: 20 }, (_, i) => ({
  time: `${i}:00`,
  value: 40 + Math.random() * 20,
  value2: 30 + Math.random() * 40,
}));

export const MonitoringChart: React.FC = () => {
  return (
    <div className="w-full h-32 opacity-80 pointer-events-none">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#3b82f6" 
            strokeWidth={2} 
            dot={false} 
            className="neon-blue"
          />
          <Line 
            type="monotone" 
            dataKey="value2" 
            stroke="#22c55e" 
            strokeWidth={2} 
            dot={false} 
            className="neon-green"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
