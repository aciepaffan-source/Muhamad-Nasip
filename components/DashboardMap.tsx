import React, { useState } from 'react';
import { MapPoint, ReportStatus, ReportCategory } from '../types';
import { MapPin, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface DashboardMapProps {
  points: MapPoint[];
}

const DashboardMap: React.FC<DashboardMapProps> = ({ points }) => {
  const [activePoint, setActivePoint] = useState<string | null>(null);

  const getStatusColor = (status: ReportStatus) => {
    switch (status) {
      case ReportStatus.NEW: return 'bg-rose-500 ring-rose-300';
      case ReportStatus.PROCESSING: return 'bg-amber-400 ring-amber-200';
      case ReportStatus.FINISHED: return 'bg-emerald-500 ring-emerald-200';
      default: return 'bg-slate-400';
    }
  };

  const getIcon = (category: ReportCategory) => {
    // Simple visual differentiation could be added here
    return null; 
  };

  return (
    <div className="relative w-full h-[400px] bg-slate-200 rounded-xl overflow-hidden border-2 border-slate-300 shadow-inner group">
      {/* Abstract Map Background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Simulated Roads/Areas */}
            <path d="M 0 50 Q 200 150 400 100 T 800 150" fill="none" stroke="#cbd5e1" strokeWidth="20" />
            <path d="M 300 0 L 350 400" fill="none" stroke="#cbd5e1" strokeWidth="15" />
            <circle cx="350" cy="180" r="60" fill="#e2e8f0" />
         </svg>
      </div>

      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-md text-xs font-mono text-slate-500 border border-slate-200 shadow-sm z-10">
        PETA DIGITAL: GERUNG PUSAT
      </div>

      {/* Map Points */}
      {points.map((point) => (
        <div
          key={point.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-125 hover:z-20"
          style={{ top: `${point.y}%`, left: `${point.x}%` }}
          onClick={() => setActivePoint(point.id === activePoint ? null : point.id)}
        >
          {/* Ping Animation for New items */}
          {point.status === ReportStatus.NEW && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75 animate-ping"></span>
          )}
          
          <div className={`relative w-4 h-4 rounded-full shadow-md border-2 border-white ring-2 ${getStatusColor(point.status)}`}></div>

          {/* Tooltip */}
          {activePoint === point.id && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-white rounded-lg shadow-xl border border-slate-100 p-3 z-30 animate-in fade-in zoom-in duration-200">
                <div className="flex items-start justify-between mb-1">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        point.status === ReportStatus.NEW ? 'bg-rose-100 text-rose-700' :
                        point.status === ReportStatus.PROCESSING ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                    }`}>
                        {point.status}
                    </span>
                    <span className="text-[10px] text-slate-400">{point.category}</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800 leading-tight mb-1">{point.location}</h4>
                <p className="text-xs text-slate-600 line-clamp-2">{point.details}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default DashboardMap;