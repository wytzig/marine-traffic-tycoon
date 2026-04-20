import { Incident } from '../types/game';
import { AlertTriangle, ShieldAlert, Zap, Users, Wrench, CheckCircle } from 'lucide-react';

interface IncidentManagerProps {
  incidents: Incident[];
  onResolve: (incidentId: string) => void;
  playerMoney: number;
}

export function IncidentManager({ incidents, onResolve, playerMoney }: IncidentManagerProps) {
  const activeIncidents = incidents.filter(i => !i.resolved);

  const getIcon = (type: Incident['type']) => {
    switch (type) {
      case 'protest':
        return <Users className="w-4 h-4" />;
      case 'cyberattack':
        return <ShieldAlert className="w-4 h-4" />;
      case 'power_outage':
        return <Zap className="w-4 h-4" />;
      case 'inspection':
        return <AlertTriangle className="w-4 h-4" />;
      case 'equipment_failure':
        return <Wrench className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: Incident['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-950/40 border-red-800/50 text-red-400';
      case 'high':
        return 'bg-orange-950/40 border-orange-800/50 text-orange-400';
      case 'medium':
        return 'bg-yellow-950/40 border-yellow-800/50 text-yellow-400';
      case 'low':
        return 'bg-blue-950/40 border-blue-800/50 text-blue-400';
    }
  };

  const getResolveCost = (severity: Incident['severity']) => {
    switch (severity) {
      case 'critical': return 50000;
      case 'high': return 30000;
      case 'medium': return 15000;
      case 'low': return 5000;
    }
  };

  if (activeIncidents.length === 0) {
    return (
      <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-6 text-center">
        <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
        <div className="text-sm text-slate-400">All systems nominal</div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/80 border border-red-900/30 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-red-900/20">
        <AlertTriangle className="w-5 h-5 text-red-400" />
        <h3 className="font-semibold text-red-300">ACTIVE INCIDENTS</h3>
        <span className="ml-auto bg-red-900/40 text-red-400 px-2 py-0.5 rounded text-xs">
          {activeIncidents.length}
        </span>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {activeIncidents.map((incident) => {
          const cost = getResolveCost(incident.severity);

          return (
            <div
              key={incident.id}
              className={`rounded-lg p-3 border ${getSeverityColor(incident.severity)}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{getIcon(incident.type)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="font-semibold text-sm">
                      {incident.type.toUpperCase().replace('_', ' ')}
                    </div>
                    <div className="text-xs px-2 py-0.5 bg-black/20 rounded">
                      {incident.severity.toUpperCase()}
                    </div>
                  </div>

                  <div className="text-xs opacity-90 mb-3">
                    {incident.description}
                  </div>

                  <button
                    onClick={() => onResolve(incident.id)}
                    disabled={playerMoney < cost}
                    className="w-full bg-black/30 hover:bg-black/50 disabled:opacity-50 disabled:cursor-not-allowed border border-current px-3 py-1.5 rounded transition-all text-xs font-medium"
                  >
                    Resolve Issue (${cost.toLocaleString()})
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
