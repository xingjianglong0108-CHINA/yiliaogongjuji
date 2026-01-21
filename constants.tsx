
import React from 'react';
import { Activity, Zap, Baby, ShieldCheck, HeartPulse, Microscope, Droplets } from 'lucide-react';
import { MedicalTool } from './types';

export const MEDICAL_TOOLS: MedicalTool[] = [
  {
    id: 'triage',
    title: '分诊及生命支持系统',
    description: '专业的急诊分诊分级与基础/高级生命支持决策支持系统。',
    icon: <Activity className="w-6 h-6" />,
    url: 'https://erkepinggu.netlify.app/',
    color: 'from-blue-600 to-cyan-400',
    status: 'active'
  },
  {
    id: 'scccg',
    title: 'SCCCG决策系统',
    description: '基于SCCCG协作组方案制定的辅助决策工具',
    icon: <Zap className="w-6 h-6" />,
    url: 'https://aljcgj.netlify.app/',
    color: 'from-emerald-600 to-teal-400',
    status: 'active'
  },
  {
    id: 'neonate-pn',
    title: '新生儿肠外营养 (PN) 系统',
    description: '精准的新生儿营养需求计算与个体化PN方案配方生成。',
    icon: <Baby className="w-6 h-6" />,
    url: 'https://neonatepn.netlify.app/',
    color: 'from-indigo-600 to-blue-500',
    status: 'active'
  },
  {
    id: 'vaccine',
    title: '疫苗接种评估',
    description: '针对复杂病史的疫苗接种建议、时效性与安全性评估。',
    icon: <ShieldCheck className="w-6 h-6" />,
    url: 'https://yimiaoiao.netlify.app/',
    color: 'from-purple-600 to-pink-500',
    status: 'active'
  },
  {
    id: 'coagulation',
    title: '儿童出凝血异常辅助决策',
    description: '针对儿童出凝血功能障碍的临床辅助评估与诊疗决策支持。',
    icon: <Droplets className="w-6 h-6" />,
    url: 'https://chuningxue.netlify.app/',
    color: 'from-amber-500 to-orange-400',
    status: 'active'
  }
];

export const SYSTEM_STATS = [
  { label: '系统状态', value: '运行良好', icon: <HeartPulse className="text-green-500 w-4 h-4" /> },
  { label: '核心节点', value: '12 Active', icon: <Microscope className="text-blue-500 w-4 h-4" /> },
];
