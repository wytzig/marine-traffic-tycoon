import { GameEvent } from '../types/game';
import { AlertCircle, Info, AlertTriangle } from 'lucide-react';

interface EventLogProps {
  events: GameEvent[];
}

export function EventLog({ events }: EventLogProps) {
  const getIcon = (type: GameEvent['type']) => {
    switch (type) {
      case 'danger':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  const getBgColor = (type: GameEvent['type']) => {
    switch (type) {
      case 'danger':
        return 'bg-red-950/30 border-red-800/30';
      case 'warning':
        return 'bg-yellow-950/30 border-yellow-800/30';
      default:
        return 'bg-blue-950/30 border-blue-800/30';
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-lg p-4 h-full flex flex-col">
      <h3 className="font-semibold text-slate-300 mb-3 pb-2 border-b border-slate-700/50">EVENT LOG</h3>
      <div className="flex-1 overflow-y-auto space-y-2 scrollbar-thin">
        {events.slice(-10).reverse().map((event) => (
          <div key={event.id} className={`p-3 rounded border ${getBgColor(event.type)}`}>
            <div className="flex items-start gap-2">
              {getIcon(event.type)}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-slate-200">{event.title}</div>
                <div className="text-xs text-slate-400 mt-1">{event.description}</div>
              </div>
            </div>
          </div>
        ))}
        {events.length === 0 && (
          <div className="text-center text-slate-500 text-sm py-8">No events yet</div>
        )}
      </div>
    </div>
  );
}
