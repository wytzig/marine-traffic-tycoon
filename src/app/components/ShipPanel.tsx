import { Ship } from '../types/game';
import { Users, Package, Heart, TrendingUp, TrendingDown } from 'lucide-react';

interface ShipPanelProps {
  ship: Ship | null;
  onRepairCrew: (shipId: string) => void;
  onLoadCargo: (shipId: string) => void;
  playerMoney: number;
}

export function ShipPanel({ ship, onRepairCrew, onLoadCargo, playerMoney }: ShipPanelProps) {
  if (!ship) {
    return (
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-lg p-6 text-center">
        <div className="text-slate-500">Select a ship to view details</div>
      </div>
    );
  }

  const crewMoraleColor = ship.crew.morale > 70 ? 'text-green-400' : ship.crew.morale > 40 ? 'text-yellow-400' : 'text-red-400';
  const crewHealthColor = ship.crew.health > 70 ? 'text-green-400' : ship.crew.health > 40 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-lg p-4">
      <div className="mb-4 pb-3 border-b border-slate-700/50">
        <h2 className="text-xl font-semibold text-blue-300">{ship.name}</h2>
        <div className="text-sm text-slate-400 mt-1 uppercase tracking-wide">{ship.type} VESSEL</div>
      </div>

      {/* Status indicators */}
      <div className="space-y-3 mb-4">
        {/* Crew */}
        <div className="bg-slate-950/50 rounded p-3">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-300">Crew Status</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <div className="text-slate-500">Count</div>
              <div className="text-slate-200">{ship.crew.count}</div>
            </div>
            <div>
              <div className="text-slate-500">Morale</div>
              <div className={`flex items-center gap-1 ${crewMoraleColor}`}>
                {ship.crew.morale}%
                {ship.crew.morale > 70 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              </div>
            </div>
            <div>
              <div className="text-slate-500">Health</div>
              <div className={crewHealthColor}>{ship.crew.health}%</div>
            </div>
            <div>
              <div className="text-slate-500">Wages/day</div>
              <div className="text-yellow-400">${ship.crew.dailyWages}</div>
            </div>
          </div>
        </div>

        {/* Cargo */}
        <div className="bg-slate-950/50 rounded p-3">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-300">Cargo Hold</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Capacity</span>
              <span className="text-slate-200">
                {ship.cargo.current}/{ship.cargo.capacity} tonnes
              </span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all"
                style={{ width: `${(ship.cargo.current / ship.cargo.capacity) * 100}%` }}
              />
            </div>
            {ship.cargo.type && (
              <div className="text-sm">
                <span className="text-slate-500">Type: </span>
                <span className="text-slate-200">{ship.cargo.type}</span>
              </div>
            )}
          </div>
        </div>

        {/* Income */}
        <div className="bg-slate-950/50 rounded p-3">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-300">Financial</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <div className="text-slate-500">Daily Income</div>
              <div className="text-green-400">+${ship.dailyIncome}</div>
            </div>
            <div>
              <div className="text-slate-500">Net Profit</div>
              <div className={ship.dailyIncome - ship.crew.dailyWages > 0 ? 'text-green-400' : 'text-red-400'}>
                ${ship.dailyIncome - ship.crew.dailyWages}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <button
          onClick={() => onRepairCrew(ship.id)}
          disabled={playerMoney < 5000 || ship.crew.health >= 90}
          className="w-full bg-green-900/40 hover:bg-green-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-green-700/50 disabled:border-slate-700/30 text-green-300 px-4 py-2 rounded transition-all text-sm"
        >
          Improve Crew Morale ($5,000)
        </button>
        <button
          onClick={() => onLoadCargo(ship.id)}
          disabled={playerMoney < 10000 || ship.cargo.current >= ship.cargo.capacity}
          className="w-full bg-blue-900/40 hover:bg-blue-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-blue-700/50 disabled:border-slate-700/30 text-blue-300 px-4 py-2 rounded transition-all text-sm"
        >
          Load Cargo ($10,000)
        </button>
      </div>
    </div>
  );
}
