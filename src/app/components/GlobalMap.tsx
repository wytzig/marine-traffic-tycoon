import { DataCenter, Region, Incident } from '../types/game';
import { Server, AlertTriangle, Construction, MapPin, Plus } from 'lucide-react';

interface GlobalMapProps {
  datacenters: DataCenter[];
  regions: Region[];
  incidents: Incident[];
  onDatacenterClick: (id: string) => void;
  onRegionClick: (region: Region) => void;
  selectedId: string | null;
}

export function GlobalMap({ datacenters, regions, incidents, onDatacenterClick, onRegionClick, selectedId }: GlobalMapProps) {
  const getStatusColor = (dc: DataCenter) => {
    if (dc.status === 'under_threat') return 'text-red-500';
    if (dc.status === 'operational') return 'text-green-500';
    if (dc.status === 'construction') return 'text-yellow-500';
    return 'text-blue-400';
  };

  const hasActiveIncident = (dcId: string) => {
    return incidents.some(i => i.datacenterId === dcId && !i.resolved);
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-lg overflow-hidden border border-slate-700/50 shadow-2xl">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-400" />
            </pattern>
            <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e40af" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#mapGradient)" />
        </svg>
      </div>

      {/* Stylized continents */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none">
        {/* North America */}
        <path d="M 80 150 Q 120 100, 200 120 L 250 180 Q 240 250, 200 280 L 120 260 Q 90 200, 80 150 Z" fill="currentColor" className="text-blue-300" />

        {/* Europe */}
        <path d="M 450 120 Q 480 110, 520 130 L 540 180 Q 530 210, 500 220 L 460 200 Q 450 160, 450 120 Z" fill="currentColor" className="text-blue-300" />

        {/* Asia */}
        <path d="M 650 140 Q 700 120, 760 150 L 800 220 Q 780 280, 740 300 L 670 270 Q 650 200, 650 140 Z" fill="currentColor" className="text-blue-300" />
      </svg>

      {/* Latitude/Longitude lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none">
        <line x1="0" y1="33%" x2="100%" y2="33%" stroke="currentColor" strokeWidth="1" className="text-blue-400" strokeDasharray="5,5" />
        <line x1="0" y1="66%" x2="100%" y2="66%" stroke="currentColor" strokeWidth="1" className="text-blue-400" strokeDasharray="5,5" />
        <line x1="25%" y1="0" x2="25%" y2="100%" stroke="currentColor" strokeWidth="1" className="text-blue-400" strokeDasharray="5,5" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="1" className="text-blue-400" strokeDasharray="5,5" />
        <line x1="75%" y1="0" x2="75%" y2="100%" stroke="currentColor" strokeWidth="1" className="text-blue-400" strokeDasharray="5,5" />
      </svg>

      {/* Title overlay */}
      <div className="absolute top-4 left-4 pointer-events-none">
        <div className="text-blue-400/40 text-sm font-mono tracking-wider">GLOBAL INFRASTRUCTURE MAP</div>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 rounded-lg p-3 text-xs">
        <div className="font-semibold text-slate-300 mb-2">LEGEND</div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-dashed border-slate-600 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
            </div>
            <span className="text-slate-400">Available Location</span>
          </div>
          <div className="flex items-center gap-2">
            <Construction className="w-4 h-4 text-yellow-500" />
            <span className="text-slate-400">Under Construction</span>
          </div>
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-green-500" />
            <span className="text-slate-400">Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <span className="text-slate-400">Active Incident</span>
          </div>
        </div>
      </div>

      {/* Available regions (clickable to build) */}
      {regions.filter(r => r.available).map((region) => {
        const hasDatacenter = datacenters.some(dc => dc.location.city === region.name);
        if (hasDatacenter) return null;

        return (
          <div
            key={region.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
            style={{ left: `${region.x}%`, top: `${region.y}%` }}
          >
            {/* Location marker */}
            <div className="relative">
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-slate-600 bg-slate-800/50 flex items-center justify-center hover:border-blue-500 hover:bg-blue-900/30 transition-all cursor-pointer group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                <div className="w-3 h-3 rounded-full bg-slate-600 group-hover:bg-blue-500 transition-colors" />
              </div>

              {/* Pulsing ring on hover */}
              <div className="absolute inset-0 rounded-full border-2 border-blue-500 opacity-0 group-hover:opacity-50 group-hover:animate-ping" />

              {/* City name label */}
              <div className="absolute left-10 top-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-slate-950/95 backdrop-blur-sm px-2 py-1 rounded text-xs text-blue-400 font-semibold whitespace-nowrap border border-blue-800/50">
                  {region.name}
                </div>
              </div>
            </div>

            {/* Build button on hover */}
            <button
              onClick={() => onRegionClick(region)}
              className="absolute left-10 top-8 opacity-0 group-hover:opacity-100 transition-all bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-lg z-50 whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              Build Here
            </button>

            {/* Detailed tooltip */}
            <div className="absolute left-10 top-16 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/95 backdrop-blur-sm px-3 py-2 rounded-lg text-xs border border-slate-700 whitespace-nowrap z-40 min-w-[240px] mt-2">
              <div className="font-semibold text-blue-400 mb-2">{region.name}, {region.country}</div>
              <div className="space-y-1 text-slate-400">
                <div className="flex justify-between">
                  <span>Power Cost:</span>
                  <span className="text-slate-300">${region.powerCost}/MWh</span>
                </div>
                <div className="flex justify-between">
                  <span>Labor Cost:</span>
                  <span className="text-slate-300">${region.laborCost}/month</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax Rate:</span>
                  <span className="text-slate-300">{region.taxRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Regulation:</span>
                  <span className={
                    region.regulationLevel === 'low' ? 'text-green-400' :
                    region.regulationLevel === 'medium' ? 'text-yellow-400' : 'text-red-400'
                  }>{region.regulationLevel.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Active datacenters */}
      {datacenters.map((dc) => {
        const isSelected = selectedId === dc.id;
        const activeIncident = hasActiveIncident(dc.id);

        return (
          <div
            key={dc.id}
            className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all group ${
              isSelected ? 'scale-125 z-30' : 'z-20'
            }`}
            style={{ left: `${dc.location.x}%`, top: `${dc.location.y}%` }}
            onClick={() => onDatacenterClick(dc.id)}
          >
            <div className="relative">
              {/* Alert indicator for incidents */}
              {activeIncident && (
                <>
                  <div className="absolute -inset-3 bg-red-500/30 rounded-full animate-ping" />
                  <div className="absolute -top-2 -right-2 z-10">
                    <AlertTriangle className="w-4 h-4 text-red-500 drop-shadow-lg animate-pulse" />
                  </div>
                </>
              )}

              {/* Main datacenter icon */}
              <div className={`relative p-2 rounded-lg ${isSelected ? 'bg-blue-600/30 ring-2 ring-blue-400' : 'bg-slate-800/50'} backdrop-blur-sm transition-all group-hover:scale-110 group-hover:shadow-lg`}>
                {dc.status === 'operational' && <Server className={`w-6 h-6 ${getStatusColor(dc)} drop-shadow-lg`} />}
                {dc.status === 'construction' && <Construction className={`w-6 h-6 ${getStatusColor(dc)} drop-shadow-lg`} />}
                {dc.status === 'planning' && <Server className="w-6 h-6 text-blue-400 opacity-50" />}
              </div>

              {/* Construction progress ring */}
              {dc.status === 'construction' && (
                <svg className="absolute -inset-2 w-14 h-14 -rotate-90 pointer-events-none">
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="text-slate-700"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="text-yellow-500"
                    strokeDasharray={`${dc.construction.progress * 1.51} 151`}
                  />
                </svg>
              )}

              {/* Datacenter name */}
              <div className="absolute left-12 top-0 pointer-events-none">
                <div className={`bg-slate-950/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold border ${
                  isSelected ? 'text-blue-400 border-blue-600' : 'text-slate-300 border-slate-700 opacity-0 group-hover:opacity-100'
                } transition-opacity whitespace-nowrap`}>
                  {dc.name}
                </div>
              </div>

              {/* Detailed tooltip */}
              <div className="absolute left-12 top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/95 backdrop-blur-sm px-3 py-2 rounded-lg text-xs border border-slate-700 whitespace-nowrap z-50 min-w-[260px]">
                <div className="font-semibold text-blue-400">{dc.name}</div>
                <div className="text-slate-500 text-xs mb-2">{dc.location.city}, {dc.location.country}</div>

                <div className="space-y-1 text-slate-400">
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className={getStatusColor(dc)}>{dc.status.toUpperCase()}</span>
                  </div>
                  {dc.status === 'construction' && (
                    <div className="flex justify-between">
                      <span>Progress:</span>
                      <span className="text-yellow-400">{dc.construction.progress}% ({dc.construction.phase})</span>
                    </div>
                  )}
                  {dc.status === 'operational' && (
                    <>
                      <div className="flex justify-between">
                        <span>Hardware:</span>
                        <span className="text-slate-300">{dc.hardware.gpus} GPU / {dc.hardware.cpus} CPU</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Power:</span>
                        <span className={dc.power.consumption > dc.power.capacity * 0.9 ? 'text-red-400' : 'text-green-400'}>
                          {dc.power.consumption}/{dc.power.capacity} MW
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Jobs:</span>
                        <span className="text-green-400">{dc.local.jobsCreated}</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-700 pt-1 mt-1">
                        <span className="font-semibold">Revenue:</span>
                        <span className="text-green-400 font-semibold">${dc.revenue.toLocaleString()}/day</span>
                      </div>
                    </>
                  )}
                  {activeIncident && (
                    <div className="text-red-400 flex items-center gap-1 mt-2 pt-2 border-t border-slate-700">
                      <AlertTriangle className="w-3 h-3" />
                      Active incident - click to manage
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Quick stats overlay */}
      <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-sm border border-slate-700/50 rounded-lg px-4 py-2">
        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-slate-500">Operational:</span>
            <span className="ml-2 text-green-400 font-semibold">
              {datacenters.filter(dc => dc.status === 'operational').length}
            </span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <div>
            <span className="text-slate-500">Building:</span>
            <span className="ml-2 text-yellow-400 font-semibold">
              {datacenters.filter(dc => dc.status === 'construction').length}
            </span>
          </div>
          <div className="h-4 w-px bg-slate-700" />
          <div>
            <span className="text-slate-500">Incidents:</span>
            <span className="ml-2 text-red-400 font-semibold">
              {incidents.filter(i => !i.resolved).length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
