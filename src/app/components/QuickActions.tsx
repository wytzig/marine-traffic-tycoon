import { Zap, DollarSign, Info } from 'lucide-react';

interface QuickActionsProps {
  onShowInfo: () => void;
  totalDatacenters: number;
  operationalDatacenters: number;
  playerMoney: number;
}

export function QuickActions({ onShowInfo, totalDatacenters, operationalDatacenters, playerMoney }: QuickActionsProps) {
  return (
    <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-4">
      <h3 className="font-semibold text-slate-300 mb-3 pb-2 border-b border-slate-700/50 flex items-center gap-2">
        <Zap className="w-4 h-4 text-yellow-400" />
        Quick Actions
      </h3>

      <div className="space-y-2">
        {/* Info Button */}
        <button
          onClick={onShowInfo}
          className="w-full bg-blue-900/40 hover:bg-blue-800/60 border border-blue-700/50 text-blue-300 px-4 py-3 rounded-lg transition-all text-sm flex items-center gap-3 group"
        >
          <Info className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <div className="flex-1 text-left">
            <div className="font-semibold">Game Guide</div>
            <div className="text-xs text-blue-400/70">Learn how to play</div>
          </div>
        </button>

        {/* Global Overview */}
        <div className="bg-slate-950/50 rounded-lg p-3 space-y-2">
          <div className="text-xs font-semibold text-slate-400 mb-2">GLOBAL OVERVIEW</div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500">Total Facilities:</span>
            <span className="text-sm font-semibold text-blue-400">{totalDatacenters}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500">Operational:</span>
            <span className="text-sm font-semibold text-green-400">{operationalDatacenters}</span>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-slate-800">
            <span className="text-xs text-slate-500">Available Regions:</span>
            <span className="text-sm font-semibold text-purple-400">6</span>
          </div>
        </div>

        {/* Financial Status */}
        <div className={`rounded-lg p-3 border ${
          playerMoney > 100000
            ? 'bg-green-950/30 border-green-800/30'
            : playerMoney > 50000
            ? 'bg-yellow-950/30 border-yellow-800/30'
            : 'bg-red-950/30 border-red-800/30'
        }`}>
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className={`w-4 h-4 ${
              playerMoney > 100000 ? 'text-green-400' : playerMoney > 50000 ? 'text-yellow-400' : 'text-red-400'
            }`} />
            <span className="text-xs font-semibold text-slate-300">Financial Status</span>
          </div>

          <div className="text-xs text-slate-400">
            {playerMoney > 200000 && "Excellent - Ready for expansion"}
            {playerMoney > 100000 && playerMoney <= 200000 && "Good - Can build new datacenter"}
            {playerMoney > 50000 && playerMoney <= 100000 && "Moderate - Focus on upgrades"}
            {playerMoney <= 50000 && "Low - Wait for revenue or resolve incidents"}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="bg-slate-950/50 rounded-lg p-3">
          <div className="text-xs font-semibold text-slate-400 mb-2">💡 QUICK TIP</div>
          <div className="text-xs text-slate-500 leading-relaxed">
            {totalDatacenters === 0 && "Click a glowing location marker on the map to build your first datacenter!"}
            {totalDatacenters > 0 && totalDatacenters < 2 && "Build in multiple regions to diversify risk and maximize revenue."}
            {totalDatacenters >= 2 && operationalDatacenters < totalDatacenters && "Construction in progress! Upgrade existing facilities while waiting."}
            {totalDatacenters >= 2 && operationalDatacenters === totalDatacenters && "Keep security levels high and power capacity above consumption to avoid incidents."}
          </div>
        </div>

        {/* Region Recommendations */}
        {playerMoney >= 100000 && totalDatacenters < 3 && (
          <div className="bg-purple-950/30 border border-purple-800/30 rounded-lg p-3">
            <div className="text-xs font-semibold text-purple-400 mb-2">📍 RECOMMENDED REGIONS</div>
            <div className="space-y-1 text-xs text-slate-400">
              <div>• <strong className="text-purple-300">Iceland</strong> - Lowest power costs</div>
              <div>• <strong className="text-purple-300">Oregon</strong> - Low regulation, low taxes</div>
              <div>• <strong className="text-purple-300">Singapore</strong> - Strategic Asia location</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
