import React from 'react';
import { DashboardState, ReportStatus, SensorStatus } from '../types';
import DashboardMap from './DashboardMap';
import { AlertTriangle, Users, FileText, TrendingUp, CheckCircle, Clock } from 'lucide-react';

interface HomeDashboardProps {
  data: DashboardState;
}

const HomeDashboard: React.FC<HomeDashboardProps> = ({ data }) => {
  const newReports = data.reports.filter(r => r.status === ReportStatus.NEW);
  const processingReports = data.reports.filter(r => r.status === ReportStatus.PROCESSING);
  const finishedReports = data.reports.filter(r => r.status === ReportStatus.FINISHED);
  
  const activeStaff = data.staff.filter(s => s.status === 'Active').length;
  const criticalTraffic = data.sensors.filter(s => s.status === SensorStatus.CRITICAL);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Total Laporan</p>
            <h3 className="text-2xl font-bold text-slate-800">{data.reports.length}</h3>
            <p className="text-xs text-slate-400 mt-1">Hari ini</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            <FileText size={24} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Diproses</p>
            <h3 className="text-2xl font-bold text-amber-600">{processingReports.length}</h3>
            <p className="text-xs text-slate-400 mt-1">Respon avg: 2 jam</p>
          </div>
          <div className="p-3 bg-amber-50 rounded-lg text-amber-600">
            <Clock size={24} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Aparat Aktif</p>
            <h3 className="text-2xl font-bold text-emerald-600">{activeStaff}<span className="text-sm text-slate-400 font-normal">/{data.staff.length}</span></h3>
            <p className="text-xs text-slate-400 mt-1">Siap gerak</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
            <Users size={24} />
          </div>
        </div>

         <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Selesai</p>
            <h3 className="text-2xl font-bold text-indigo-600">{finishedReports.length}</h3>
            <p className="text-xs text-slate-400 mt-1">85% Rate</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
            <CheckCircle size={24} />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Early Warning & Map */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Early Warning Panel */}
          {(criticalTraffic.length > 0 || newReports.length > 0) && (
            <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 flex items-start gap-4">
              <div className="p-2 bg-white rounded-lg shadow-sm text-rose-600 animate-pulse">
                <AlertTriangle size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-rose-800 text-lg mb-1">EARLY WARNING SYSTEM</h3>
                <div className="space-y-1">
                    {criticalTraffic.map(s => (
                        <p key={s.id} className="text-sm text-rose-700">
                            • 🚦 <b>KEMACETAN PARAH</b> terdeteksi di {s.name} (Level: Critical)
                        </p>
                    ))}
                    {newReports.slice(0, 2).map(r => (
                        <p key={r.id} className="text-sm text-rose-700">
                            • 📢 Laporan Baru: <b>{r.category}</b> di {r.location}
                        </p>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Map Section */}
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
            <div className="bg-slate-800 text-white px-4 py-3 rounded-t-xl flex justify-between items-center">
                <span className="font-bold text-sm tracking-wider">PETA MONITORING TERPADU</span>
                <div className="flex gap-2 text-[10px] font-mono">
                    <span className="bg-rose-500 px-2 py-0.5 rounded text-white">PKL</span>
                    <span className="bg-amber-400 px-2 py-0.5 rounded text-black">BANGUNAN</span>
                    <span className="bg-emerald-500 px-2 py-0.5 rounded text-white">LALIN</span>
                </div>
            </div>
            <div className="p-1">
                <DashboardMap points={data.reports} />
            </div>
          </div>

        </div>

        {/* Right Column: Charts & Quick Lists */}
        <div className="space-y-6">
            
            {/* Simple Bar Chart Mockup */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <TrendingUp size={16} className="text-indigo-500"/>
                    Tren Minggu Ini
                </h4>
                <div className="h-48 flex items-end justify-between gap-2 px-2">
                    {[35, 45, 30, 60, 75, 50, 65].map((h, i) => (
                        <div key={i} className="w-full flex flex-col items-center gap-1 group">
                            <div 
                                className="w-full bg-indigo-500 rounded-t-md transition-all duration-300 group-hover:bg-indigo-600"
                                style={{ height: `${h}%` }}
                            ></div>
                            <span className="text-[10px] text-slate-400 font-mono">
                                {['S','S','R','K','J','S','M'][i]}
                            </span>
                        </div>
                    ))}
                </div>
                <div className="mt-4 flex justify-between text-xs text-slate-500 border-t pt-3">
                    <span>Low: 30</span>
                    <span className="font-bold text-indigo-600">Avg: 51</span>
                    <span>High: 75</span>
                </div>
            </div>

            {/* Staff Summary */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                 <h4 className="font-bold text-slate-800 mb-3 text-sm">Tim Lapangan Aktif</h4>
                 <div className="space-y-3">
                    {data.staff.slice(0, 3).map(staff => (
                        <div key={staff.id} className="flex items-center justify-between pb-2 border-b border-slate-50 last:border-0">
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${staff.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                                <div>
                                    <p className="text-sm font-medium text-slate-700">{staff.name}</p>
                                    <p className="text-[10px] text-slate-400">{staff.role}</p>
                                </div>
                            </div>
                            <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                                staff.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                            }`}>
                                {staff.status}
                            </span>
                        </div>
                    ))}
                 </div>
                 <button className="w-full mt-2 text-xs text-indigo-600 font-medium hover:bg-indigo-50 py-2 rounded-lg transition-colors">
                    Lihat Semua Aparat
                 </button>
            </div>

        </div>

      </div>
    </div>
  );
};

export default HomeDashboard;