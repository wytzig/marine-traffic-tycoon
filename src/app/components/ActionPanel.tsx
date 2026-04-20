import { GameAction } from '../types/game';
import { Zap, Clock } from 'lucide-react';

interface ActionPanelProps {
  actions: GameAction[];
  onActionUse: (actionId: string) => void;
  currentTime: number;
}

export function ActionPanel({ actions, onActionUse, currentTime }: ActionPanelProps) {
  const getTimeRemaining = (action: GameAction) => {
    if (!action.lastUsed) return 0;
    const elapsed = currentTime - action.lastUsed;
    const remaining = action.cooldown - elapsed;
    return Math.max(0, remaining);
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${Math.ceil(seconds)}s`;
    return `${Math.floor(seconds / 60)}m ${Math.ceil(seconds % 60)}s`;
  };

  return (
    <div className="bg-slate-900/80 border border-red-900/30 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-red-900/20">
        <Zap className="w-5 h-5 text-red-400" />
        <h3 className="font-semibold text-red-300 tracking-wide">TACTICAL ACTIONS</h3>
      </div>

      <div className="space-y-2">
        {actions.map((action) => {
          const timeRemaining = getTimeRemaining(action);
          const isReady = timeRemaining === 0;
          const progress = action.lastUsed
            ? Math.min(100, ((currentTime - action.lastUsed) / action.cooldown) * 100)
            : 100;

          return (
            <button
              key={action.id}
              onClick={() => isReady && onActionUse(action.id)}
              disabled={!isReady}
              className={`w-full text-left p-3 rounded border transition-all ${
                isReady
                  ? 'bg-red-950/40 border-red-800/50 hover:bg-red-900/60 hover:border-red-700 cursor-pointer'
                  : 'bg-slate-950/40 border-slate-800/30 cursor-not-allowed opacity-60'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className={`font-semibold text-sm ${isReady ? 'text-red-300' : 'text-slate-400'}`}>
                    {action.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{action.description}</div>
                </div>
                {!isReady && (
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    {formatTime(timeRemaining)}
                  </div>
                )}
              </div>

              {/* Cooldown progress bar */}
              <div className="w-full h-1 bg-slate-800/50 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    isReady ? 'bg-red-500' : 'bg-slate-600'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex gap-2 mt-2 text-xs">
                <span className="text-slate-500">Cost:</span>
                <span className="text-yellow-400">${action.cost.toLocaleString()}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
