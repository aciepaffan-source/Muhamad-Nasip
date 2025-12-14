import React from 'react';
import { DashboardState, Staff } from '../types';
import { Shield, User, Calendar, Phone, MoreHorizontal } from 'lucide-react';

interface StaffManagerProps {
  data: DashboardState;
}

const StaffManager: React.FC<StaffManagerProps> = ({ data }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6">
        
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Shield size={24} />
                </div>
                <div>
                    <div className="text-2xl font-bold text-slate-800">12</div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">Total Personil</div>
                </div>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <User size={24} />
                </div>
                <div>
                    <div className="text-2xl font-bold text-slate-800">8</div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">Sedang Bertugas</div>
                </div>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Calendar size={24} />
                </div>
                <div>
                    <div className="text-2xl font-bold text-slate-800">3</div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">Tim Patroli</div>
                </div>
             </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Staff List */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Daftar Personil Satpol PP & Linmas</h3>
                    <button className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700">
                        + Tambah Personil
                    </button>
                </div>
                <div className="divide-y divide-slate-100">
                    {data.staff.map((staff) => (
                        <div key={staff.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                                    {staff.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">{staff.name}</h4>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <span className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-600 border border-slate-200">{staff.role}</span>
                                        {staff.assignment && <span>• {staff.assignment}</span>}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                                    staff.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                                    staff.status === 'Off Duty' ? 'bg-slate-100 text-slate-500' :
                                    'bg-amber-100 text-amber-700'
                                }`}>
                                    {staff.status}
                                </span>
                                <button className="text-slate-400 hover:text-slate-600"><Phone size={16} /></button>
                                <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Schedule */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                 <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Calendar size={18} className="text-indigo-500"/>
                    Jadwal Patroli
                 </h3>
                 <div className="space-y-4">
                    <div className="relative pl-4 border-l-2 border-indigo-200 pb-4">
                        <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                        <p className="text-xs font-bold text-indigo-600 mb-1">HARI INI (SENIN)</p>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm">
                            <p className="font-bold text-slate-800">Tim A: Pasar Gerung</p>
                            <p className="text-xs text-slate-500">08:00 - 12:00 • Agus K, Budi S</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm mt-2">
                            <p className="font-bold text-slate-800">Tim B: Jl. Sudirman</p>
                            <p className="text-xs text-slate-500">13:00 - 17:00 • Joko, Siti M</p>
                        </div>
                    </div>
                    
                    <div className="relative pl-4 border-l-2 border-slate-200">
                        <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                        <p className="text-xs font-bold text-slate-500 mb-1">BESOK (SELASA)</p>
                        <div className="bg-white p-3 rounded-lg border border-slate-100 text-sm">
                            <p className="font-bold text-slate-700">Tim A: Simpang Lima</p>
                            <p className="text-xs text-slate-400">08:00 - 12:00 • Rina, Doni</p>
                        </div>
                    </div>
                 </div>
            </div>

        </div>
    </div>
  );
};

export default StaffManager;