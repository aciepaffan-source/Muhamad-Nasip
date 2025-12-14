import React from 'react';
import { TrafficSensor, SensorStatus } from '../types';
import { Activity, Radio } from 'lucide-react';

interface SensorListProps {
  sensors: TrafficSensor[];
}

const SensorList: React.FC<SensorListProps> = ({ sensors }) => {
  const getStatusColor = (status: SensorStatus) => {
    switch (status) {
      case SensorStatus.CRITICAL: return 'text-rose-600 bg-rose-50 border-rose-100';
      case SensorStatus.WARNING: return 'text-amber-600 bg-amber-50 border-amber-100';
      case SensorStatus.NORMAL: return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    }
  };

  const getDotColor = (status: SensorStatus) => {
    switch (status) {
      case SensorStatus.CRITICAL: return 'bg-rose-500';
      case SensorStatus.WARNING: return 'bg-amber-500';
      case SensorStatus.NORMAL: return 'bg-emerald-500';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <Radio size={18} className="text-indigo-500" />
          Sensor IoT Aktif
        </h3>
        <span className="text-xs font-mono text-slate-400">Live Feed</span>
      </div>
      
      <div className="p-2 overflow-y-auto custom-scrollbar flex-1">
        <div className="space-y-2">
          {sensors.map((sensor) => (
            <div key={sensor.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
              <div className="flex items-center gap-3">
                <div className="relative">
                    <div className={`w-2.5 h-2.5 rounded-full ${getDotColor(sensor.status)}`}></div>
                    {sensor.status === SensorStatus.CRITICAL && (
                        <div className={`absolute inset-0 w-2.5 h-2.5 rounded-full ${getDotColor(sensor.status)} animate-ping opacity-75`}></div>
                    )}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-700">{sensor.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">Kepadatan: {sensor.value}%</div>
                </div>
              </div>
              <div className={`text-xs font-semibold px-2 py-1 rounded-md border ${getStatusColor(sensor.status)}`}>
                {sensor.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SensorList;