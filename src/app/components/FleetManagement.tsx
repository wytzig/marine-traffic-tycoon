import { Ship } from '../types/game';
import { ShoppingCart, Anchor, Waves } from 'lucide-react';

interface FleetManagementProps {
  ships: Ship[];
  playerMoney: number;
  onBuyShip: (type: 'cargo' | 'cruise') => void;
}

const SHIP_PRICES = {
  cargo: 50000,
  cruise: 100000,
};

export function FleetManagement({ ships, playerMoney, onBuyShip }: FleetManagementProps) {
  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-700/50">
        <ShoppingCart className="w-5 h-5 text-slate-400" />
        <h3 className="font-semibold text-slate-300">SHIPYARD</h3>
      </div>

      <div className="space-y-3">
        {/* Cargo Ship */}
        <div className="bg-slate-950/50 rounded-lg p-4 border border-slate-800/50">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <Anchor className="w-6 h-6 text-blue-400" />
              <div>
                <h4 className="font-semibold text-blue-300">Cargo Vessel</h4>
                <p className="text-xs text-slate-500 mt-0.5">Reliable freight transport</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-yellow-400 font-semibold">${SHIP_PRICES.cargo.toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs mb-3">
            <div>
              <div className="text-slate-500">Cargo</div>
              <div className="text-slate-300">1000t</div>
            </div>
            <div>
              <div className="text-slate-500">Crew</div>
              <div className="text-slate-300">20</div>
            </div>
            <div>
              <div className="text-slate-500">Income</div>
              <div className="text-green-400">$2,000/day</div>
            </div>
          </div>
          <button
            onClick={() => onBuyShip('cargo')}
            disabled={playerMoney < SHIP_PRICES.cargo}
            className="w-full bg-blue-900/40 hover:bg-blue-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-blue-700/50 disabled:border-slate-700/30 text-blue-300 px-3 py-2 rounded transition-all text-sm"
          >
            Purchase Cargo Ship
          </button>
        </div>

        {/* Cruise Ship */}
        <div className="bg-slate-950/50 rounded-lg p-4 border border-slate-800/50">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <Waves className="w-6 h-6 text-cyan-400" />
              <div>
                <h4 className="font-semibold text-cyan-300">Cruise Liner</h4>
                <p className="text-xs text-slate-500 mt-0.5">High-value passenger transport</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-yellow-400 font-semibold">${SHIP_PRICES.cruise.toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs mb-3">
            <div>
              <div className="text-slate-500">Passengers</div>
              <div className="text-slate-300">500</div>
            </div>
            <div>
              <div className="text-slate-500">Crew</div>
              <div className="text-slate-300">50</div>
            </div>
            <div>
              <div className="text-slate-500">Income</div>
              <div className="text-green-400">$5,000/day</div>
            </div>
          </div>
          <button
            onClick={() => onBuyShip('cruise')}
            disabled={playerMoney < SHIP_PRICES.cruise}
            className="w-full bg-cyan-900/40 hover:bg-cyan-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-cyan-700/50 disabled:border-slate-700/30 text-cyan-300 px-3 py-2 rounded transition-all text-sm"
          >
            Purchase Cruise Ship
          </button>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700/50">
        <div className="text-xs text-slate-500">Current Fleet: {ships.length} vessels</div>
      </div>
    </div>
  );
}
