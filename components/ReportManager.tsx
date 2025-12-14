import React from 'react';
import { DashboardState, ReportStatus } from '../types';
import { Filter, Search, Eye, Download } from 'lucide-react';

interface ReportManagerProps {
  data: DashboardState;
}

const ReportManager: React.FC<ReportManagerProps> = ({ data }) => {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div>
            <h2 className="text-lg font-bold text-slate-800">Manajemen Laporan Warga</h2>
            <p className="text-xs text-slate-500">Total {data.reports.length} laporan tercatat bulan ini</p>
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
                <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Cari laporan..." 
                    className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
                />
            </div>
            <button className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg border border-slate-200">
                <Filter size={18} />
            </button>
            <button className="p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg border border-indigo-200">
                <Download size={18} />
            </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                    <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Tanggal</th>
                        <th className="px-6 py-4">Pelapor</th>
                        <th className="px-6 py-4">Kategori</th>
                        <th className="px-6 py-4">Lokasi</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                    {data.reports.map((report, idx) => (
                        <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-mono text-slate-400">#{idx + 1}</td>
                            <td className="px-6 py-4 text-slate-600">{report.timestamp || 'Hari ini'}</td>
                            <td className="px-6 py-4 font-medium text-slate-800">{report.reporter || 'Anonim'}</td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-600">
                                    {report.category}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-600 max-w-[200px] truncate">{report.location}</td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                                    report.status === ReportStatus.NEW ? 'bg-rose-100 text-rose-700' :
                                    report.status === ReportStatus.PROCESSING ? 'bg-amber-100 text-amber-700' :
                                    'bg-emerald-100 text-emerald-700'
                                }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                        report.status === ReportStatus.NEW ? 'bg-rose-500' :
                                        report.status === ReportStatus.PROCESSING ? 'bg-amber-500' :
                                        'bg-emerald-500'
                                    }`}></span>
                                    {report.status}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <button className="text-indigo-600 hover:text-indigo-800 font-medium text-xs flex items-center gap-1">
                                    <Eye size={14} /> Detail
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
            <span>Menampilkan {data.reports.length} dari {data.reports.length} data</span>
            <div className="flex gap-2">
                <button className="px-3 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-50" disabled>Sebelumnya</button>
                <button className="px-3 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50">Selanjutnya</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ReportManager;