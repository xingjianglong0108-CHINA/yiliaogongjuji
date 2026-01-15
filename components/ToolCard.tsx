
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { MedicalTool } from '../types';

interface ToolCardProps {
  tool: MedicalTool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group card-3d relative flex flex-col p-8 rounded-[2.5rem] glass subtle-shadow transition-all duration-500 hover:scale-[1.04] hover:-translate-y-2 hover:bg-white/70 active:scale-95 cursor-pointer h-full min-h-[16rem]"
    >
      {/* Dynamic colorful bottom glow based on tool color */}
      <div className={`absolute -bottom-2 -left-2 -right-2 h-16 bg-gradient-to-t ${tool.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 pointer-events-none`}></div>
      
      {/* Decorative reflection line at the top */}
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent z-20"></div>
      
      <div className="card-content-3d relative z-10 flex flex-col h-full">
        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
        
        {/* Gradient Icon Container */}
        <div className={`w-14 h-14 rounded-[1.25rem] bg-gradient-to-br ${tool.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-black/10 transform group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500`}>
          {tool.icon}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-3 leading-tight tracking-tight group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-blue-600 transition-all duration-300">
          {tool.title}
        </h3>
        
        <p className="text-sm text-gray-500 leading-relaxed font-medium line-clamp-3">
          {tool.description}
        </p>

        <div className="mt-auto pt-6 flex items-center gap-2.5">
          <div className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-gradient-to-r ${tool.color} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r ${tool.color}`}></span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 group-hover:text-gray-600 transition-colors">
            Ready to Support
          </span>
        </div>
      </div>
      
      {/* Light sweep animation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none z-0"></div>
    </a>
  );
};
