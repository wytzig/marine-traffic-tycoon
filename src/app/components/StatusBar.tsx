import { DollarSign, Ship, AlertCircle, TrendingUp } from 'lucide-react';

interface StatusBarProps {
  money: number;
  shipCount: number;
  politicalTension: number;
  dailyIncome: number;
  gameTime: string;
}

export function StatusBar({ money, shipCount, politicalTension, dailyIncome, gameTime }: StatusBarProps) {
  const tensionColor =
    politicalTension > 70 ? 'text-red-400' : politicalTension > 40 ? 'text-yellow-400' : 'text-green-400';

  return (
    <div className="bg-slate-900/80 border-b border-slate-700/50 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-yellow-400" />
            <div>
              <div className="text-xs text-slate-500">Treasury</div>
              <div className="text-lg font-semibold text-yellow-400">${money.toLocaleString()}</div>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-700" />

          <div className="flex items-center gap-2">
            <Ship className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-xs text-slate-500">Fleet</div>
              <div className="text-lg font-semibold text-blue-400">{shipCount}</div>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-700" />

          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <div>
              <div className="text-xs text-slate-500">Daily Income</div>
              <div className="text-lg font-semibold text-green-400">+${dailyIncome.toLocaleString()}</div>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-700" />

          <div className="flex items-center gap-2">
            <AlertCircle className={`w-5 h-5 ${tensionColor}`} />
            <div>
              <div className="text-xs text-slate-500">Political Tension</div>
              <div className={`text-lg font-semibold ${tensionColor}`}>{politicalTension}%</div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-slate-500">Game Time</div>
          <div className="text-sm font-mono text-slate-300">{gameTime}</div>
        </div>
      </div>
    </div>
  );
}
