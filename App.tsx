import React, { useState, useCallback } from 'react';
import { 
  Menu,
  Map as MapIcon, 
  RotateCcw, 
  Sparkles,
  Loader2,
  LayoutDashboard,
  ClipboardList,
  TrafficCone,
  Users,
  ShieldAlert,
  Bell
} from 'lucide-react';

import { 
  DashboardState, 
  ReportStatus, 
  ReportCategory, 
  SensorStatus, 
  MapPoint, 
  TrafficSensor,
  Staff,
  CommunityGroup,
  ViewState
} from './types';

import { generateExecutiveSummary } from './services/geminiService';
import HomeDashboard from './components/HomeDashboard';
import ReportManager from './components/ReportManager';
import TrafficMonitor from './components/TrafficMonitor';
import CommunityProgram from './components/CommunityProgram';
import StaffManager from './components/StaffManager';

// -- Mock Data Generator --
const INITIAL_REPORTS: MapPoint[] = [
  { id: '1', x: 20, y: 30, status: ReportStatus.NEW, category: ReportCategory.PKL, location: 'Simpang Lima', details: 'PKL menutupi bahu jalan utara.', timestamp: '14:30', reporter: 'Anonim' },
  { id: '2', x: 45, y: 50, status: ReportStatus.PROCESSING, category: ReportCategory.BUILDING, location: 'Jl. Sudirman No. 4', details: 'Renovasi tanpa izin IMB.', timestamp: '10:15', reporter: 'Budi S.' },
  { id: '3', x: 70, y: 20, status: ReportStatus.FINISHED, category: ReportCategory.TRAFFIC, location: 'Pasar Gerung', details: 'Lampu merah mati sudah diperbaiki.', timestamp: 'Kemarin', reporter: 'Sari W.' },
  { id: '4', x: 60, y: 80, status: ReportStatus.NEW, category: ReportCategory.TRAFFIC, location: 'Bypass BIL', details: 'Kecelakaan ringan, butuh derek.', timestamp: '15:45', reporter: 'Polantas' },
  { id: '5', x: 30, y: 60, status: ReportStatus.FINISHED, category: ReportCategory.PKL, location: 'Taman Kota', details: 'Penertiban pedagang kaki lima.', timestamp: '08:00', reporter: 'Satpol PP' },
];

const INITIAL_SENSORS: TrafficSensor[] = [
  { id: 's1', name: 'Jl. Sudirman', status: SensorStatus.WARNING, value: 65, trend: [40,50,60,65,70,65] },
  { id: 's2', name: 'Pasar Gerung', status: SensorStatus.NORMAL, value: 24, trend: [80,70,50,30,25,24] },
  { id: 's3', name: 'Simpang Lima', status: SensorStatus.CRITICAL, value: 89, trend: [50,60,70,80,90,89] },
  { id: 's4', name: 'Gerung Selatan', status: SensorStatus.NORMAL, value: 15, trend: [10,15,12,15,14,15] },
  { id: 's5', name: 'Jl. Merdeka', status: SensorStatus.CRITICAL, value: 92, trend: [60,70,85,90,95,92] },
];

const INITIAL_STAFF: Staff[] = [
  { id: 'st1', name: 'Agus Kurnia', role: 'Satpol PP', status: 'Active', assignment: 'Pasar Gerung' },
  { id: 'st2', name: 'Siti Marlina', role: 'Satpol PP', status: 'Leave' },
  { id: 'st3', name: 'Joko Santoso', role: 'Linmas', status: 'Active', assignment: 'Patroli Sore' },
  { id: 'st4', name: 'Budi Hartono', role: 'Satpol PP', status: 'Active', assignment: 'Simpang Lima' },
  { id: 'st5', name: 'Rina Wati', role: 'Linmas', status: 'Off Duty' },
];

const INITIAL_GROUPS: CommunityGroup[] = [
  { id: 'g1', name: 'Gerung Bersih', location: 'RT 05/RW 03', score: 95, members: 15, activities: ['Patroli Mingguan', 'Kerja Bakti'], level: 'Gold' },
  { id: 'g2', name: 'Warga Peduli', location: 'RT 07/RW 02', score: 89, members: 10, activities: ['Siskamling'], level: 'Silver' },
  { id: 'g3', name: 'Pemuda Kreatif', location: 'RT 01/RW 04', score: 85, members: 20, activities: ['Sosialisasi'], level: 'Silver' },
];

const App: React.FC = () => {
  const [data, setData] = useState<DashboardState>({
    reports: INITIAL_REPORTS,
    sensors: INITIAL_SENSORS,
    staff: INITIAL_STAFF,
    communityGroups: INITIAL_GROUPS,
    lastUpdated: new Date()
  });

  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [isLoading, setIsLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        lastUpdated: new Date(),
        sensors: prev.sensors.map(s => ({
            ...s,
            value: Math.max(0, Math.min(100, s.value + (Math.random() * 20 - 10))),
            status: (s.value > 80 ? SensorStatus.CRITICAL : s.value > 50 ? SensorStatus.WARNING : SensorStatus.NORMAL)
        }))
      }));
      setIsLoading(false);
    }, 1200);
  }, []);

  const handleAiAnalysis = async () => {
    if (!process.env.API_KEY) {
        setAiSummary("API Key Demo Mode: Laporan PKL meningkat 20% di area Pasar. Rekomendasi: Kerahkan tim patroli B ke Jl. Sudirman jam 16:00.");
        return;
    }
    setIsAiLoading(true);
    const summary = await generateExecutiveSummary(data);
    setAiSummary(summary);
    setIsAiLoading(false);
  };

  const navItems = [
    { id: 'HOME', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'REPORTS', label: 'Manajemen Laporan', icon: ClipboardList },
    { id: 'TRAFFIC', label: 'Monitoring Lalu Lintas', icon: TrafficCone },
    { id: 'COMMUNITY', label: 'Sahabat Tertib', icon: Users },
    { id: 'STAFF', label: 'Manajemen Aparat', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <header className="bg-indigo-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-indigo-700 rounded-lg">
                <MapIcon size={24} className="text-white"/> 
             </div>
             <div>
                <h1 className="text-lg font-bold tracking-tight leading-none">GTSS</h1>
                <p className="text-[10px] text-indigo-300 tracking-wider">GERUNG TERTIB SMART SYSTEM</p>
             </div>
          </div>

          <div className="flex items-center gap-4">
             {/* AI Button */}
             <button 
                onClick={handleAiAnalysis}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-full transition-all border border-indigo-400/50 shadow-sm"
            >
                {isAiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} className="text-yellow-300" />}
                {isAiLoading ? 'Menganalisis Kota...' : 'Analisis AI'}
            </button>

            <div className="h-6 w-px bg-indigo-700"></div>

            <div className="flex items-center gap-3">
                <button className="relative p-2 hover:bg-indigo-700 rounded-full transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-indigo-800"></span>
                </button>
                <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold">Bpk. Camat</p>
                    <p className="text-[10px] text-indigo-300">Administrator</p>
                </div>
                <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center border-2 border-indigo-300">
                    <Users size={16} />
                </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 flex flex-col md:flex-row gap-6">
         
         {/* Sidebar Navigation (Desktop) / Tabs (Mobile) */}
         <nav className="md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-2 sticky top-24">
                <div className="flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setCurrentView(item.id as ViewState)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                                currentView === item.id 
                                ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' 
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                        >
                            <item.icon size={18} className={currentView === item.id ? "text-indigo-600" : "text-slate-400"} />
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* System Status Small Widget */}
            <div className="mt-6 bg-slate-800 rounded-xl p-4 text-slate-300 text-xs hidden md:block">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <RotateCcw size={12} className={isLoading ? "animate-spin" : ""} />
                    SYSTEM STATUS
                </h4>
                <div className="space-y-2 font-mono">
                    <div className="flex justify-between">
                        <span>Database</span>
                        <span className="text-emerald-400">ONLINE</span>
                    </div>
                    <div className="flex justify-between">
                        <span>CCTV Server</span>
                        <span className="text-emerald-400">98% UP</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-700 pt-2">
                        <span>Last Sync</span>
                        <span>{data.lastUpdated.toLocaleTimeString()}</span>
                    </div>
                </div>
                <button 
                    onClick={handleRefresh}
                    className="w-full mt-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-center transition-colors"
                >
                    Refresh Data
                </button>
            </div>
         </nav>

         {/* Content Area */}
         <main className="flex-1 min-w-0">
            
            {/* AI Insight Box */}
            {aiSummary && (
                <div className="mb-6 bg-gradient-to-r from-indigo-50 to-white border border-indigo-100 rounded-xl p-4 flex items-start gap-3 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Sparkles size={100} className="text-indigo-500" />
                    </div>
                    <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600 shrink-0">
                        <Sparkles size={20} />
                    </div>
                    <div className="relative z-10 flex-1">
                        <h3 className="text-sm font-bold text-indigo-900 mb-1">Rekomendasi Cerdas Sistem (GTSS AI)</h3>
                        <p className="text-sm text-slate-700 leading-relaxed">{aiSummary}</p>
                    </div>
                    <button onClick={() => setAiSummary(null)} className="text-slate-400 hover:text-slate-600 relative z-10">×</button>
                </div>
            )}

            {/* Views Switcher */}
            {currentView === 'HOME' && <HomeDashboard data={data} />}
            {currentView === 'REPORTS' && <ReportManager data={data} />}
            {currentView === 'TRAFFIC' && <TrafficMonitor data={data} />}
            {currentView === 'COMMUNITY' && <CommunityProgram data={data} />}
            {currentView === 'STAFF' && <StaffManager data={data} />}

         </main>

      </div>
    </div>
  );
};

export default App;