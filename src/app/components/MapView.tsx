import { Ship, MapHazard } from '../types/game';
import { Anchor, AlertTriangle, Waves } from 'lucide-react';

interface MapViewProps {
  ships: Ship[];
  hazards: MapHazard[];
  onShipClick: (shipId: string) => void;
  selectedShipId: string | null;
}

export function MapView({ ships, hazards, onShipClick, selectedShipId }: MapViewProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-blue-900/20 to-blue-950/40 rounded-lg overflow-hidden border border-blue-800/30">
      {/* Strait of Hormuz waters */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <pattern id="waves" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 Q10 10, 20 20 T40 20" stroke="currentColor" fill="none" strokeWidth="0.5" className="text-blue-400" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#waves)" />
        </svg>
      </div>

      {/* Geographic labels */}
      <div className="absolute top-4 left-4 text-blue-300/60 text-xs font-mono">IRAN</div>
      <div className="absolute bottom-4 right-4 text-blue-300/60 text-xs font-mono">OMAN</div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-400/40 text-sm font-mono">
        STRAIT OF HORMUZ
      </div>

      {/* Hazards (mines) */}
      {hazards.map((hazard) => (
        <div
          key={hazard.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 group"
          style={{ left: `${hazard.x}%`, top: `${hazard.y}%` }}
        >
          <div className="relative">
            <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
            <div className="absolute -inset-2 bg-red-500/20 rounded-full animate-ping" />
          </div>
          <div className="absolute left-6 top-0 opacity-0 group-hover:opacity-100 transition-opacity bg-red-900/90 px-2 py-1 rounded text-xs text-red-200 whitespace-nowrap z-10">
            {hazard.type.toUpperCase()}
          </div>
        </div>
      ))}

      {/* Ships */}
      {ships.map((ship) => (
        <div
          key={ship.id}
          className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group ${
            selectedShipId === ship.id ? 'scale-125 z-20' : 'z-10'
          }`}
          style={{
            left: `${ship.position.x}%`,
            top: `${ship.position.y}%`,
          }}
          onClick={() => onShipClick(ship.id)}
        >
          <div className="relative">
            {ship.type === 'cargo' && (
              <Anchor className={`w-5 h-5 ${selectedShipId === ship.id ? 'text-yellow-400' : 'text-blue-400'} drop-shadow-lg`} />
            )}
            {ship.type === 'cruise' && (
              <Waves className={`w-5 h-5 ${selectedShipId === ship.id ? 'text-yellow-400' : 'text-cyan-400'} drop-shadow-lg`} />
            )}
            {ship.status === 'moving' && (
              <div className="absolute -inset-1 bg-blue-400/20 rounded-full animate-ping" />
            )}
            {ship.status === 'danger' && (
              <div className="absolute -inset-1 bg-red-500/40 rounded-full animate-pulse" />
            )}
          </div>

          {/* Ship info tooltip */}
          <div className="absolute left-6 top-0 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/95 px-3 py-2 rounded-lg text-xs border border-slate-700 whitespace-nowrap z-30 min-w-[200px]">
            <div className="font-semibold text-blue-300">{ship.name}</div>
            <div className="text-slate-400 mt-1">
              Type: <span className="text-slate-300">{ship.type}</span>
            </div>
            <div className="text-slate-400">
              Crew: <span className={ship.crew.morale > 60 ? 'text-green-400' : 'text-yellow-400'}>{ship.crew.count}</span>
            </div>
            <div className="text-slate-400">
              Cargo: <span className="text-slate-300">{ship.cargo.current}/{ship.cargo.capacity}t</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
