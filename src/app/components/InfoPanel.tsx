import { X, Info, Zap, Server, DollarSign, Shield, Users, TrendingUp, AlertTriangle, Construction } from 'lucide-react';

interface InfoPanelProps {
  onClose: () => void;
}

export function InfoPanel({ onClose }: InfoPanelProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <Info className="w-6 h-6 text-blue-400" />
            <div>
              <h2 className="text-xl font-semibold text-blue-400">Game Guide</h2>
              <div className="text-sm text-slate-500">How to build your datacenter empire</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Getting Started */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Construction className="w-5 h-5" />
              Getting Started
            </h3>
            <div className="bg-slate-950/50 rounded-lg p-4 space-y-3 text-sm text-slate-300">
              <p>
                <strong className="text-blue-400">Goal:</strong> Build and manage a global network of datacenters to maximize profit while keeping local governments and communities happy.
              </p>
              <p>
                <strong className="text-blue-400">Starting Capital:</strong> You begin with $300,000. Use this wisely to build your first datacenter.
              </p>
              <p>
                <strong className="text-blue-400">Map Navigation:</strong> Click on glowing location markers to view region details. Click "Build Here" to start construction in that region.
              </p>
            </div>
          </section>

          {/* Building Datacenters */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Server className="w-5 h-5" />
              Building Datacenters
            </h3>
            <div className="bg-slate-950/50 rounded-lg p-4 space-y-3 text-sm text-slate-300">
              <div>
                <strong className="text-yellow-400">Construction Sequence:</strong>
                <ol className="list-decimal list-inside mt-2 space-y-1 ml-2">
                  <li><strong>Utilities Phase:</strong> Install power lines, water, and fiber optic cables</li>
                  <li><strong>Foundation Phase:</strong> Secure building permits and lay foundation</li>
                  <li><strong>Building Phase:</strong> Construct datacenter shell and cooling systems</li>
                  <li><strong>Equipment Phase:</strong> Install server racks and security systems</li>
                </ol>
                <p className="mt-2 text-slate-400">Each phase takes time to complete. Construction happens automatically - just wait!</p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <strong className="text-purple-400">Power Types:</strong>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div className="bg-slate-900/50 p-2 rounded">
                    <div className="font-semibold text-slate-200">Grid Power</div>
                    <div className="text-xs text-slate-500">Standard, balanced option</div>
                    <div className="text-xs mt-1">Cost: $50k • Capacity: 100 MW</div>
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded">
                    <div className="font-semibold text-slate-200">Solar Farm</div>
                    <div className="text-xs text-slate-500">Eco-friendly, +15% approval</div>
                    <div className="text-xs mt-1">Cost: $120k • Capacity: 80 MW</div>
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded">
                    <div className="font-semibold text-slate-200">Nuclear Power</div>
                    <div className="text-xs text-slate-500">High capacity, -20% approval</div>
                    <div className="text-xs mt-1">Cost: $250k • Capacity: 200 MW</div>
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded">
                    <div className="font-semibold text-slate-200">Hybrid System</div>
                    <div className="text-xs text-slate-500">Best of both, +10% approval</div>
                    <div className="text-xs mt-1">Cost: $180k • Capacity: 150 MW</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Managing Operations */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Managing Operations
            </h3>
            <div className="bg-slate-950/50 rounded-lg p-4 space-y-3 text-sm text-slate-300">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Server className="w-4 h-4 text-purple-400" />
                  <strong className="text-purple-400">Hardware Upgrades</strong>
                </div>
                <ul className="space-y-1 ml-6">
                  <li><strong>GPU Clusters ($50k):</strong> +10 GPUs, +$3,000/day revenue, +5 MW power, +2 jobs</li>
                  <li><strong>CPU Racks ($30k):</strong> +15 CPUs, +$1,500/day revenue, +3 MW power, +1 job</li>
                </ul>
                <p className="mt-2 text-slate-400 text-xs">⚠️ Watch your power consumption! Upgrade power capacity if needed.</p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <strong className="text-cyan-400">Security Management</strong>
                </div>
                <ul className="space-y-1 ml-6">
                  <li><strong>Physical Security ($25k):</strong> +20% security, +5 guards, improves public opinion</li>
                  <li><strong>Digital Security ($25k):</strong> +20% cyber defense, protects against attacks</li>
                </ul>
                <p className="mt-2 text-slate-400 text-xs">⚠️ Security degrades over time! Physical: -2%/day, Digital: -3%/day</p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <strong className="text-yellow-400">Power Management</strong>
                </div>
                <p className="ml-6">
                  Upgrade power capacity ($100k) to add +50 MW when you're running low. If consumption exceeds 90% of capacity, performance may suffer.
                </p>
              </div>
            </div>
          </section>

          {/* Incidents */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Handling Incidents
            </h3>
            <div className="bg-slate-950/50 rounded-lg p-4 space-y-3 text-sm text-slate-300">
              <p>Random incidents will occur that threaten your datacenters. Resolve them quickly to minimize disruption!</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="bg-red-950/30 border border-red-800/30 p-2 rounded">
                  <div className="font-semibold text-red-400">Critical ($50k)</div>
                  <div className="text-xs text-slate-400">Power outages, major breaches</div>
                </div>
                <div className="bg-orange-950/30 border border-orange-800/30 p-2 rounded">
                  <div className="font-semibold text-orange-400">High ($30k)</div>
                  <div className="text-xs text-slate-400">Cyberattacks, equipment failure</div>
                </div>
                <div className="bg-yellow-950/30 border border-yellow-800/30 p-2 rounded">
                  <div className="font-semibold text-yellow-400">Medium ($15k)</div>
                  <div className="text-xs text-slate-400">Protests, minor incidents</div>
                </div>
                <div className="bg-blue-950/30 border border-blue-800/30 p-2 rounded">
                  <div className="font-semibold text-blue-400">Low ($5k)</div>
                  <div className="text-xs text-slate-400">Inspections, routine issues</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 pt-2">💡 High security levels reduce the chance of incidents occurring.</p>
            </div>
          </section>

          {/* Local Relations */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Local Relations
            </h3>
            <div className="bg-slate-950/50 rounded-lg p-4 space-y-3 text-sm text-slate-300">
              <div>
                <strong className="text-green-400">Government Approval:</strong>
                <p className="mt-1 text-slate-400">Affected by power type choice, incident resolution, and security investments. Low approval increases incident risk.</p>
              </div>
              <div>
                <strong className="text-green-400">Public Opinion:</strong>
                <p className="mt-1 text-slate-400">Improves with job creation and security upgrades. Poor opinion can lead to protests.</p>
              </div>
              <div>
                <strong className="text-green-400">Jobs Created:</strong>
                <p className="mt-1 text-slate-400">Each hardware upgrade creates jobs. More jobs = better local relations.</p>
              </div>
            </div>
          </section>

          {/* Economy */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Economy & Revenue
            </h3>
            <div className="bg-slate-950/50 rounded-lg p-4 space-y-3 text-sm text-slate-300">
              <p>
                <strong className="text-green-400">Daily Revenue:</strong> Every 30 seconds = 1 game day. Revenue is calculated from all operational datacenters.
              </p>
              <p>
                <strong className="text-red-400">Costs:</strong> Power costs are deducted from revenue. Each region has different power and labor costs.
              </p>
              <div className="bg-slate-900/50 p-3 rounded border-l-2 border-blue-500">
                <strong className="text-blue-400">Strategy Tip:</strong>
                <p className="text-xs mt-1 text-slate-400">
                  Iceland has the lowest power costs ($40/MWh) making it ideal for large-scale GPU operations.
                  However, high-regulation regions like Frankfurt and Tokyo may require more careful management.
                </p>
              </div>
            </div>
          </section>

          {/* Tips */}
          <section>
            <h3 className="text-lg font-semibold text-blue-400 mb-3">💡 Pro Tips</h3>
            <div className="bg-gradient-to-br from-blue-950/30 to-purple-950/30 border border-blue-800/30 rounded-lg p-4 space-y-2 text-sm text-slate-300">
              <p>• Start with low-regulation regions (Oregon, Iceland) to build momentum</p>
              <p>• Maintain security above 70% to reduce incident frequency</p>
              <p>• Balance GPU and CPU investments based on power availability</p>
              <p>• Choose solar/hybrid power for better long-term government relations</p>
              <p>• Keep an emergency fund for resolving critical incidents</p>
              <p>• Monitor power consumption - running at 90%+ capacity is risky</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
