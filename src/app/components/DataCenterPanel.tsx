import { DataCenter } from '../types/game';
import { Server, Cpu, Zap, Shield, Users, TrendingUp, AlertCircle } from 'lucide-react';

interface DataCenterPanelProps {
  datacenter: DataCenter | null;
  playerMoney: number;
  onUpgradeGPU: (id: string) => void;
  onUpgradeCPU: (id: string) => void;
  onUpgradeSecurity: (id: string, type: 'physical' | 'digital') => void;
  onUpgradePower: (id: string) => void;
}

export function DataCenterPanel({
  datacenter,
  playerMoney,
  onUpgradeGPU,
  onUpgradeCPU,
  onUpgradeSecurity,
  onUpgradePower,
}: DataCenterPanelProps) {
  if (!datacenter) {
    return (
      <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-6 text-center">
        <Server className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <div className="text-slate-500">Select a datacenter to manage</div>
      </div>
    );
  }

  const gpuCost = 50000;
  const cpuCost = 30000;
  const securityCost = 25000;
  const powerCost = 100000;

  return (
    <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-4 space-y-4">
      {/* Header */}
      <div className="pb-3 border-b border-slate-700/50">
        <h2 className="text-xl font-semibold text-blue-400">{datacenter.name}</h2>
        <div className="text-sm text-slate-500 mt-1">
          {datacenter.location.city}, {datacenter.location.country}
        </div>
        <div className={`text-xs mt-2 px-2 py-1 rounded inline-block ${
          datacenter.status === 'operational' ? 'bg-green-900/40 text-green-400' :
          datacenter.status === 'construction' ? 'bg-yellow-900/40 text-yellow-400' :
          datacenter.status === 'under_threat' ? 'bg-red-900/40 text-red-400' :
          'bg-blue-900/40 text-blue-400'
        }`}>
          {datacenter.status.toUpperCase().replace('_', ' ')}
        </div>
      </div>

      {datacenter.status === 'construction' && (
        <div className="bg-yellow-950/30 border border-yellow-800/30 rounded p-3">
          <div className="text-sm font-semibold text-yellow-400 mb-2">Construction in Progress</div>
          <div className="text-xs text-slate-400 mb-2">
            Phase: {datacenter.construction.phase.toUpperCase().replace('_', ' ')}
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-500 transition-all duration-500"
              style={{ width: `${datacenter.construction.progress}%` }}
            />
          </div>
          <div className="text-xs text-slate-500 mt-1 text-right">{datacenter.construction.progress}%</div>
        </div>
      )}

      {datacenter.status === 'operational' && (
        <>
          {/* Hardware */}
          <div className="bg-slate-950/50 rounded p-3 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-300 pb-2 border-b border-slate-800">
              <Cpu className="w-4 h-4" />
              Hardware Configuration
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-400">GPU Clusters</span>
                <span className="text-sm text-slate-200">{datacenter.hardware.gpus}/{datacenter.hardware.maxGpus}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-purple-500"
                  style={{ width: `${(datacenter.hardware.gpus / datacenter.hardware.maxGpus) * 100}%` }}
                />
              </div>
              <button
                onClick={() => onUpgradeGPU(datacenter.id)}
                disabled={playerMoney < gpuCost || datacenter.hardware.gpus >= datacenter.hardware.maxGpus}
                className="w-full bg-purple-900/40 hover:bg-purple-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-purple-700/50 disabled:border-slate-700/30 text-purple-300 px-3 py-1.5 rounded transition-all text-xs"
              >
                Add GPU Cluster (${gpuCost.toLocaleString()})
              </button>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-400">CPU Racks</span>
                <span className="text-sm text-slate-200">{datacenter.hardware.cpus}/{datacenter.hardware.maxCpus}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-blue-500"
                  style={{ width: `${(datacenter.hardware.cpus / datacenter.hardware.maxCpus) * 100}%` }}
                />
              </div>
              <button
                onClick={() => onUpgradeCPU(datacenter.id)}
                disabled={playerMoney < cpuCost || datacenter.hardware.cpus >= datacenter.hardware.maxCpus}
                className="w-full bg-blue-900/40 hover:bg-blue-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-blue-700/50 disabled:border-slate-700/30 text-blue-300 px-3 py-1.5 rounded transition-all text-xs"
              >
                Add CPU Rack (${cpuCost.toLocaleString()})
              </button>
            </div>
          </div>

          {/* Power */}
          <div className="bg-slate-950/50 rounded p-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-3">
              <Zap className="w-4 h-4" />
              Power Infrastructure
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Type:</span>
                <span className="text-slate-300 uppercase">{datacenter.power.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Consumption:</span>
                <span className="text-slate-300">{datacenter.power.consumption} MW</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Capacity:</span>
                <span className={datacenter.power.consumption > datacenter.power.capacity * 0.9 ? 'text-red-400' : 'text-green-400'}>
                  {datacenter.power.capacity} MW
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${datacenter.power.consumption > datacenter.power.capacity * 0.9 ? 'bg-red-500' : 'bg-green-500'}`}
                  style={{ width: `${(datacenter.power.consumption / datacenter.power.capacity) * 100}%` }}
                />
              </div>
              <button
                onClick={() => onUpgradePower(datacenter.id)}
                disabled={playerMoney < powerCost}
                className="w-full mt-2 bg-yellow-900/40 hover:bg-yellow-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-yellow-700/50 disabled:border-slate-700/30 text-yellow-300 px-3 py-1.5 rounded transition-all"
              >
                Upgrade Power (+50 MW, ${powerCost.toLocaleString()})
              </button>
            </div>
          </div>

          {/* Security */}
          <div className="bg-slate-950/50 rounded p-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-3">
              <Shield className="w-4 h-4" />
              Security Status
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-500">Physical Security</span>
                  <span className="text-xs text-slate-300">{datacenter.security.physical}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${datacenter.security.physical > 70 ? 'bg-green-500' : datacenter.security.physical > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${datacenter.security.physical}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-500">Digital Security</span>
                  <span className="text-xs text-slate-300">{datacenter.security.digital}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${datacenter.security.digital > 70 ? 'bg-green-500' : datacenter.security.digital > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${datacenter.security.digital}%` }}
                  />
                </div>
              </div>
              <div className="text-xs text-slate-500">Guards on duty: {datacenter.security.guards}</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpgradeSecurity(datacenter.id, 'physical')}
                  disabled={playerMoney < securityCost || datacenter.security.physical >= 100}
                  className="bg-green-900/40 hover:bg-green-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-green-700/50 disabled:border-slate-700/30 text-green-300 px-2 py-1.5 rounded transition-all text-xs"
                >
                  +Physical
                </button>
                <button
                  onClick={() => onUpgradeSecurity(datacenter.id, 'digital')}
                  disabled={playerMoney < securityCost || datacenter.security.digital >= 100}
                  className="bg-cyan-900/40 hover:bg-cyan-800/60 disabled:bg-slate-800/40 disabled:text-slate-600 border border-cyan-700/50 disabled:border-slate-700/30 text-cyan-300 px-2 py-1.5 rounded transition-all text-xs"
                >
                  +Digital
                </button>
              </div>
              <div className="text-xs text-slate-500 text-center">${securityCost.toLocaleString()} each</div>
            </div>
          </div>

          {/* Local Relations */}
          <div className="bg-slate-950/50 rounded p-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-3">
              <Users className="w-4 h-4" />
              Local Impact
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-slate-500">Government Approval</span>
                  <span className={datacenter.local.governmentApproval > 70 ? 'text-green-400' : datacenter.local.governmentApproval > 40 ? 'text-yellow-400' : 'text-red-400'}>
                    {datacenter.local.governmentApproval}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${datacenter.local.governmentApproval > 70 ? 'bg-green-500' : datacenter.local.governmentApproval > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${datacenter.local.governmentApproval}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-slate-500">Public Opinion</span>
                  <span className={datacenter.local.publicOpinion > 70 ? 'text-green-400' : datacenter.local.publicOpinion > 40 ? 'text-yellow-400' : 'text-red-400'}>
                    {datacenter.local.publicOpinion}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${datacenter.local.publicOpinion > 70 ? 'bg-green-500' : datacenter.local.publicOpinion > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${datacenter.local.publicOpinion}%` }}
                  />
                </div>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-slate-500">Jobs Created:</span>
                <span className="text-green-400">{datacenter.local.jobsCreated}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tax Rate:</span>
                <span className="text-slate-300">{datacenter.local.taxRate}%</span>
              </div>
            </div>
          </div>

          {/* Revenue */}
          <div className="bg-green-950/30 border border-green-800/30 rounded p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-green-400">Daily Revenue</span>
              </div>
              <span className="text-lg font-bold text-green-400">${datacenter.revenue.toLocaleString()}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
