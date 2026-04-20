import { Region } from '../types/game';
import { X, Zap, DollarSign, Scale, Briefcase } from 'lucide-react';

interface BuildDialogProps {
  region: Region | null;
  onClose: () => void;
  onConfirm: (region: Region, powerType: 'grid' | 'solar' | 'nuclear' | 'hybrid') => void;
  playerMoney: number;
}

const POWER_TYPES = [
  {
    type: 'grid' as const,
    name: 'Grid Power',
    description: 'Standard electrical grid connection',
    cost: 50000,
    capacity: 100,
    environmental: 'Medium',
    approval: 0,
  },
  {
    type: 'solar' as const,
    name: 'Solar Farm',
    description: 'Renewable solar energy infrastructure',
    cost: 120000,
    capacity: 80,
    environmental: 'High',
    approval: +15,
  },
  {
    type: 'nuclear' as const,
    name: 'Nuclear Power',
    description: 'Dedicated nuclear power plant',
    cost: 250000,
    capacity: 200,
    environmental: 'Low',
    approval: -20,
  },
  {
    type: 'hybrid' as const,
    name: 'Hybrid System',
    description: 'Mix of grid and renewable sources',
    cost: 180000,
    capacity: 150,
    environmental: 'High',
    approval: +10,
  },
];

export function BuildDialog({ region, onClose, onConfirm, playerMoney }: BuildDialogProps) {
  if (!region) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-blue-400">Build Datacenter</h2>
            <div className="text-sm text-slate-500 mt-1">
              {region.name}, {region.country}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Region Info */}
        <div className="p-4 border-b border-slate-700">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-slate-400" />
              <div>
                <div className="text-slate-500">Power Cost</div>
                <div className="text-slate-200">${region.powerCost}/MWh</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-slate-400" />
              <div>
                <div className="text-slate-500">Labor Cost</div>
                <div className="text-slate-200">${region.laborCost}/month</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-slate-400" />
              <div>
                <div className="text-slate-500">Tax Rate</div>
                <div className="text-slate-200">{region.taxRate}%</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-slate-400" />
              <div>
                <div className="text-slate-500">Regulation</div>
                <div className={
                  region.regulationLevel === 'low' ? 'text-green-400' :
                  region.regulationLevel === 'medium' ? 'text-yellow-400' : 'text-red-400'
                }>
                  {region.regulationLevel.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Power Type Selection */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Select Power Infrastructure
          </h3>

          <div className="grid gap-3">
            {POWER_TYPES.map((power) => {
              const totalCost = 100000 + power.cost; // Base construction + power
              const canAfford = playerMoney >= totalCost;

              return (
                <button
                  key={power.type}
                  onClick={() => canAfford && onConfirm(region, power.type)}
                  disabled={!canAfford}
                  className={`text-left p-4 rounded-lg border transition-all ${
                    canAfford
                      ? 'bg-slate-950/50 border-slate-700 hover:border-blue-600 hover:bg-slate-900/80 cursor-pointer'
                      : 'bg-slate-950/30 border-slate-800 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-semibold text-blue-400">{power.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{power.description}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 font-semibold">${totalCost.toLocaleString()}</div>
                      <div className="text-xs text-slate-500">total</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="text-slate-500">Capacity</div>
                      <div className="text-slate-300">{power.capacity} MW</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Environmental</div>
                      <div className={
                        power.environmental === 'High' ? 'text-green-400' :
                        power.environmental === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                      }>
                        {power.environmental}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Approval Impact</div>
                      <div className={power.approval > 0 ? 'text-green-400' : power.approval < 0 ? 'text-red-400' : 'text-slate-400'}>
                        {power.approval > 0 ? '+' : ''}{power.approval}%
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 p-3 bg-blue-950/30 border border-blue-800/30 rounded text-xs text-blue-300">
            <strong>Note:</strong> Construction will take time and require sequential completion of utilities,
            foundation, building, and equipment installation phases. Jobs will be created for the local community.
          </div>
        </div>
      </div>
    </div>
  );
}
