import React from 'react';
import { DashboardState, SensorStatus } from '../types';
import SensorList from './SensorList';
import { Video, Maximize2, Settings, PlayCircle } from 'lucide-react';

interface TrafficMonitorProps {
  data: DashboardState;
}

const TrafficMonitor: React.FC<TrafficMonitorProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
      
      {/* Main CCTV Feed & Stats */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* CCTV Player */}
        <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg relative aspect-video border-2 border-slate-700">
             <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 animate-pulse">
                <div className="w-2 h-2 rounded-full bg-white"></div> LIVE
             </div>
             <div className="absolute top-4 right-4 z-10 text-white/80 font-mono text-xs">
                CAM-01: SIMPANG LIMA
             </div>
             
             {/* Simulated Video Content */}
             <div className="w-full h-full flex items-center justify-center bg-slate-800">
                <div className="text-center opacity-30">
                    <Video size={48} className="mx-auto mb-2" />
                    <p className="font-mono text-sm">VIDEO STREAM UNAVAILABLE IN PREVIEW</p>
                </div>
                {/* Traffic Abstract Visual */}
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 300 Q 400 200 800 300" stroke="white" strokeWidth="40" fill="none" strokeDasharray="20,20" className="animate-[dash_20s_linear_infinite]" />
                    <circle cx="400" cy="250" r="10" fill="yellow" className="animate-ping" />
                </svg>
             </div>

             {/* Controls */}
             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-center justify-between">
                <div className="flex gap-4 text-white">
                    <button className="hover:text-indigo-400"><PlayCircle size={24} /></button>
                    <div className="text-xs font-mono self-center">16:42:05 WITA</div>
                </div>
                <div className="flex gap-3 text-white/70">
                    <button className="hover:text-white"><Settings size={20} /></button>
                    <button className="hover:text-white"><Maximize2 size={20} /></button>
                </div>
             </div>
        </div>

        {/* Charts */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                Grafik Kepadatan Lalu Lintas (Real-time)
            </h3>
            <div className="h-48 w-full flex items-end justify-between gap-1">
                {/* Mock Chart Bars */}
                {Array.from({ length: 24 }).map((_, i) => {
                    const height = 20 + Math.random() * 60;
                    const isPeak = height > 70;
                    return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                             <div 
                                className={`w-full rounded-t-sm transition-all duration-500 ${isPeak ? 'bg-rose-500' : 'bg-slate-300'} group-hover:bg-indigo-500`}
                                style={{ height: `${height}%` }}
                             ></div>
                        </div>
                    );
                })}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-mono uppercase">
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>00:00</span>
            </div>
        </div>
      </div>

      {/* Right Sidebar: Sensor List & Hotspots */}
      <div className="flex flex-col gap-4">
        <div className="flex-1 min-h-[400px]">
            <SensorList sensors={data.sensors} />
        </div>
        
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <h4 className="text-amber-800 font-bold text-sm mb-2">Titik Rawan Macet</h4>
            <ul className="space-y-2 text-xs text-amber-900/80">
                <li className="flex justify-between">
                    <span>1. Simpang Lima</span>
                    <span className="font-bold">16:00 - 18:00</span>
                </li>
                 <li className="flex justify-between">
                    <span>2. Pasar Gerung</span>
                    <span className="font-bold">07:00 - 09:00</span>
                </li>
                 <li className="flex justify-between">
                    <span>3. Jl. Sudirman</span>
                    <span className="font-bold">17:00 - 19:00</span>
                </li>
            </ul>
        </div>
      </div>

    </div>
  );
};

export default TrafficMonitor;