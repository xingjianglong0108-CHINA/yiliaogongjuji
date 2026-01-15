
import React, { useState, useEffect } from 'react';
import { LayoutGrid, Clock, ShieldAlert } from 'lucide-react';
import { MEDICAL_TOOLS } from './constants';
import { ToolCard } from './components/ToolCard';

const App: React.FC = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-[#fbfbfd]">
      {/* 温暖咖啡馆背景 - 深度模糊 */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center transition-all duration-1000 scale-110 blur-[80px] opacity-60"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070")',
        }}
      />
      
      {/* 毛玻璃覆盖层，确保对比度 */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-white/20" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-orange-50/20 via-transparent to-blue-50/20" />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col p-4 md:p-12 lg:px-24 xl:px-48 max-w-screen-2xl mx-auto w-full">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-700 text-[10px] font-bold tracking-widest uppercase glass">
                Clinical Workflow
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-300" />
              <div className="flex items-center gap-1.5 text-[11px] text-gray-600 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                {time}
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-gray-800 pb-2 drop-shadow-sm">
              医疗工具集<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">-JEFFLONG</span>
            </h1>
            <p className="text-gray-500 font-medium text-sm mt-2 tracking-wide">
              高效、精准、实时的医疗辅助决策工作台
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-4 px-6 py-3 rounded-2xl glass subtle-shadow">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase">System Integrity</span>
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Encrypted & Secure
              </span>
            </div>
          </div>
        </header>

        {/* Tools Grid */}
        <section className="flex-1 mb-12">
          <div className="flex items-center justify-between mb-8 border-b border-gray-200/30 pb-4">
            <h2 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center gap-3">
              <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-emerald-500 rounded-full" />
              核心服务入口
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {MEDICAL_TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
            
            {/* 预留位置 */}
            <div className="flex flex-col items-center justify-center p-8 rounded-[2.5rem] border-2 border-dashed border-gray-200/50 hover:border-blue-400/50 hover:bg-white/40 transition-all duration-300 group cursor-pointer h-full min-h-[16rem] glass subtle-shadow opacity-60 hover:opacity-100">
              <div className="w-14 h-14 rounded-full bg-white/50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 group-hover:scale-110 transition-all mb-4 shadow-inner">
                <LayoutGrid className="w-7 h-7" />
              </div>
              <p className="text-sm font-bold text-gray-400 group-hover:text-blue-600 transition-colors tracking-wide">扩展新工具</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto py-8 border-t border-gray-200/30 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-3 h-3 text-orange-400" />
            <p>© 2024 JEFFLONG MEDICAL TECH. 专业决策支持</p>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-blue-600 transition-colors">技术支持</a>
            <a href="#" className="hover:text-blue-600 transition-colors">数据合规</a>
            <a href="#" className="hover:text-blue-600 transition-colors">V2.4.0</a>
          </div>
        </footer>
      </div>

      {/* 装饰性光晕 */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-100/30 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/30 blur-[120px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '3s' }} />
    </div>
  );
};

export default App;
