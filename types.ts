
// Import React to resolve React namespace error
import React from 'react';

export interface MedicalTool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  url: string;
  color: string;
  status?: 'active' | 'maintenance' | 'beta';
}

export interface ChartDataPoint {
  time: string;
  value: number;
  value2: number;
}