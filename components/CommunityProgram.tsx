import React from 'react';
import { DashboardState } from '../types';
import { Trophy, Medal, Users, Award, Star, CheckCircle } from 'lucide-react';

interface CommunityProgramProps {
  data: DashboardState;
}

const CommunityProgram: React.FC<CommunityProgramProps> = ({ data }) => {
  const sortedGroups = [...data.communityGroups].sort((a, b) => b.score - a.score);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between overflow-hidden relative">
        <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-1">Program Sahabat Tertib</h2>
            <p className="text-indigo-100 text-sm">Bersama wujudkan Gerung yang aman, nyaman, dan tertib.</p>
        </div>
        <div className="relative z-10 hidden sm:block">
            <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 text-center border border-white/30">
                <div className="text-2xl font-bold">1,250</div>
                <div className="text-[10px] uppercase tracking-wider opacity-80">Total Poin Warga</div>
            </div>
        </div>
        {/* Background Decor */}
        <Trophy className="absolute right-0 bottom-0 text-white opacity-10 transform translate-x-1/4 translate-y-1/4" size={200} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Leaderboard */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <Trophy className="text-amber-500" size={18} />
                <h3 className="font-bold text-slate-800">Peringkat Wilayah (Bulan Ini)</h3>
            </div>
            <div className="p-4 space-y-4">
                {sortedGroups.map((group, idx) => (
                    <div key={group.id} className="relative">
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                {idx === 0 && <Medal size={16} className="text-yellow-500" />}
                                {idx === 1 && <Medal size={16} className="text-slate-400" />}
                                {idx === 2 && <Medal size={16} className="text-orange-500" />}
                                {group.location}
                            </span>
                            <span className="text-sm font-bold text-indigo-600">{group.score} Poin</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5">
                            <div 
                                className={`h-2.5 rounded-full ${
                                    idx === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 
                                    'bg-indigo-500'
                                }`} 
                                style={{ width: `${group.score}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Active Groups & Activities */}
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Users size={18} className="text-emerald-500" />
                    Kelompok Paling Aktif
                </h3>
                
                {sortedGroups.slice(0, 1).map(group => (
                    <div key={group.id} className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-bold text-emerald-900">{group.name}</h4>
                                <p className="text-xs text-emerald-700">{group.location} • {group.members} Anggota</p>
                            </div>
                            <Award className="text-emerald-500" size={24} />
                        </div>
                        <div className="space-y-1">
                            {group.activities.map((act, i) => (
                                <div key={i} className="text-xs flex items-center gap-2 text-emerald-800">
                                    <CheckCircle size={12} /> {act}
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 pt-3 border-t border-emerald-200 flex gap-2">
                             <button className="flex-1 py-1.5 text-xs font-bold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">
                                Beri Penghargaan
                             </button>
                             <button className="flex-1 py-1.5 text-xs font-bold text-emerald-600 bg-white border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors">
                                Lihat Detail
                             </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                    <Award size={18} className="text-purple-500" />
                    Penghargaan Terbaru
                </h3>
                <div className="space-y-3">
                    <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-xl">🥇</div>
                        <div>
                            <p className="text-sm font-bold text-slate-700">RT 03/RW 05</p>
                            <p className="text-xs text-slate-500">"Wilayah Tertertib April 2024"</p>
                        </div>
                    </div>
                    <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xl">🏅</div>
                        <div>
                            <p className="text-sm font-bold text-slate-700">RT 07/RW 02</p>
                            <p className="text-xs text-slate-500">"Patroli Siskamling Teraktif"</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default CommunityProgram;