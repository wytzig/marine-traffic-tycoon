import { useState, useEffect, useCallback } from 'react';
import { DataCenter, Region, Incident, ConstructionSequence, GlobalEvent, ConstructionStep } from './types/game';
import { GlobalMap } from './components/GlobalMap';
import { DataCenterPanel } from './components/DataCenterPanel';
import { ConstructionManager } from './components/ConstructionManager';
import { IncidentManager } from './components/IncidentManager';
import { BuildDialog } from './components/BuildDialog';
import { InfoPanel } from './components/InfoPanel';
import { QuickActions } from './components/QuickActions';
import { DollarSign, Globe, Zap, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const REGIONS: Region[] = [
  { id: 'r1', name: 'Virginia', country: 'USA', x: 25, y: 35, powerCost: 80, laborCost: 5000, taxRate: 15, regulationLevel: 'medium', available: true },
  { id: 'r2', name: 'Frankfurt', country: 'Germany', x: 52, y: 28, powerCost: 120, laborCost: 6500, taxRate: 25, regulationLevel: 'high', available: true },
  { id: 'r3', name: 'Singapore', country: 'Singapore', x: 78, y: 58, powerCost: 150, laborCost: 5500, taxRate: 17, regulationLevel: 'medium', available: true },
  { id: 'r4', name: 'Oregon', country: 'USA', x: 15, y: 32, powerCost: 60, laborCost: 4800, taxRate: 12, regulationLevel: 'low', available: true },
  { id: 'r5', name: 'Tokyo', country: 'Japan', x: 85, y: 38, powerCost: 140, laborCost: 7000, taxRate: 22, regulationLevel: 'high', available: true },
  { id: 'r6', name: 'Iceland', country: 'Iceland', x: 45, y: 18, powerCost: 40, laborCost: 5200, taxRate: 18, regulationLevel: 'low', available: true },
];

const createConstructionSequence = (datacenterId: string): ConstructionSequence => {
  return {
    id: `seq-${datacenterId}`,
    datacenterId,
    currentStep: 0,
    steps: [
      {
        id: 's1',
        name: 'Utility Infrastructure',
        description: 'Install power lines, water supply, and fiber optic cables',
        duration: 30,
        cost: 25000,
        completed: false,
      },
      {
        id: 's2',
        name: 'Foundation & Permits',
        description: 'Secure building permits and lay foundation',
        duration: 25,
        cost: 30000,
        completed: false,
        requires: ['s1'],
      },
      {
        id: 's3',
        name: 'Building Construction',
        description: 'Construct datacenter shell and cooling systems',
        duration: 40,
        cost: 40000,
        completed: false,
        requires: ['s2'],
      },
      {
        id: 's4',
        name: 'Equipment Installation',
        description: 'Install server racks, power distribution, and security systems',
        duration: 35,
        cost: 50000,
        completed: false,
        requires: ['s3'],
      },
    ],
  };
};

export default function App() {
  const [money, setMoney] = useState(300000);
  const [datacenters, setDatacenters] = useState<DataCenter[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [constructionSequences, setConstructionSequences] = useState<ConstructionSequence[]>([]);
  const [buildDialogRegion, setBuildDialogRegion] = useState<Region | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [gameDay, setGameDay] = useState(1);

  // Game loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime((t) => t + 1);

      // Progress construction
      setConstructionSequences((prevSeqs) =>
        prevSeqs.map((seq) => {
          const currentStep = seq.steps[seq.currentStep];
          if (!currentStep || currentStep.completed) {
            return seq;
          }

          return seq;
        })
      );

      // Every 30 seconds = 1 day
      if (currentTime % 30 === 0 && currentTime > 0) {
        setGameDay((d) => d + 1);

        // Daily revenue
        const revenue = datacenters
          .filter((dc) => dc.status === 'operational')
          .reduce((sum, dc) => sum + dc.revenue, 0);

        const powerCosts = datacenters
          .filter((dc) => dc.status === 'operational')
          .reduce((sum, dc) => sum + dc.power.cost, 0);

        const netIncome = revenue - powerCosts;
        setMoney((m) => m + netIncome);

        if (netIncome > 0) {
          toast.success('Daily Revenue', {
            description: `+$${netIncome.toLocaleString()} (Revenue: $${revenue.toLocaleString()}, Costs: $${powerCosts.toLocaleString()})`,
          });
        }

        // Degrade security over time
        setDatacenters((prev) =>
          prev.map((dc) => ({
            ...dc,
            security: {
              ...dc.security,
              physical: Math.max(0, dc.security.physical - 2),
              digital: Math.max(0, dc.security.digital - 3),
            },
          }))
        );
      }

      // Random incidents
      if (Math.random() < 0.008) {
        const operationalDCs = datacenters.filter((dc) => dc.status === 'operational');
        if (operationalDCs.length > 0) {
          const targetDC = operationalDCs[Math.floor(Math.random() * operationalDCs.length)];
          const incidentTypes = [
            {
              type: 'protest' as const,
              severity: 'medium' as const,
              description: 'Environmental activists are protesting outside the facility',
            },
            {
              type: 'cyberattack' as const,
              severity: 'high' as const,
              description: 'DDoS attack detected on network infrastructure',
            },
            {
              type: 'power_outage' as const,
              severity: 'critical' as const,
              description: 'Unexpected power failure in primary systems',
            },
            {
              type: 'inspection' as const,
              severity: 'low' as const,
              description: 'Government regulatory inspection scheduled',
            },
          ];

          const incident = incidentTypes[Math.floor(Math.random() * incidentTypes.length)];
          const newIncident: Incident = {
            id: `inc-${Date.now()}`,
            datacenterId: targetDC.id,
            timestamp: Date.now(),
            resolved: false,
            ...incident,
          };

          setIncidents((prev) => [...prev, newIncident]);
          setDatacenters((prev) =>
            prev.map((dc) =>
              dc.id === targetDC.id ? { ...dc, status: 'under_threat' } : dc
            )
          );

          toast.error(`Incident: ${targetDC.name}`, {
            description: incident.description,
          });
        }
      }

      // Progress construction steps
      if (currentTime % 5 === 0) {
        setConstructionSequences((prevSeqs) => {
          const newSeqs = prevSeqs.map((seq) => {
            const currentStep = seq.steps[seq.currentStep];
            if (!currentStep || currentStep.completed) {
              return seq;
            }

            const updatedSteps = [...seq.steps];
            updatedSteps[seq.currentStep] = { ...currentStep, completed: true };

            const nextStep = seq.currentStep + 1;

            if (nextStep >= seq.steps.length) {
              // Construction complete!
              setDatacenters((prev) =>
                prev.map((dc) => {
                  if (dc.id === seq.datacenterId) {
                    toast.success('Construction Complete!', {
                      description: `${dc.name} is now operational`,
                    });
                    return {
                      ...dc,
                      status: 'operational',
                      construction: { ...dc.construction, phase: 'complete', progress: 100 },
                    };
                  }
                  return dc;
                })
              );
              return null;
            }

            // Update datacenter construction phase
            setDatacenters((prev) =>
              prev.map((dc) => {
                if (dc.id === seq.datacenterId) {
                  const phases: Array<'utilities' | 'foundation' | 'building' | 'equipment' | 'complete'> = [
                    'utilities',
                    'foundation',
                    'building',
                    'equipment',
                  ];
                  return {
                    ...dc,
                    construction: {
                      phase: phases[nextStep] || 'complete',
                      progress: Math.floor((nextStep / seq.steps.length) * 100),
                    },
                  };
                }
                return dc;
              })
            );

            return {
              ...seq,
              steps: updatedSteps,
              currentStep: nextStep,
            };
          });

          return newSeqs.filter((seq) => seq !== null) as ConstructionSequence[];
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentTime, datacenters]);

  const handleBuildDatacenter = useCallback(
    (region: Region, powerType: 'grid' | 'solar' | 'nuclear' | 'hybrid') => {
      const baseCost = 100000;
      const powerCosts = { grid: 50000, solar: 120000, nuclear: 250000, hybrid: 180000 };
      const totalCost = baseCost + powerCosts[powerType];

      if (money < totalCost) {
        toast.error('Insufficient funds');
        return;
      }

      const newDC: DataCenter = {
        id: `dc-${Date.now()}`,
        name: `DC-${region.name}`,
        location: { ...region, x: region.x, y: region.y },
        status: 'construction',
        construction: { phase: 'utilities', progress: 0 },
        hardware: { gpus: 0, cpus: 0, maxGpus: 100, maxCpus: 200 },
        power: {
          type: powerType,
          consumption: 0,
          capacity: powerType === 'nuclear' ? 200 : powerType === 'hybrid' ? 150 : powerType === 'solar' ? 80 : 100,
          cost: 0,
        },
        security: { physical: 50, digital: 50, guards: 10 },
        local: {
          governmentApproval: 60 + (powerType === 'solar' ? 15 : powerType === 'nuclear' ? -20 : powerType === 'hybrid' ? 10 : 0),
          publicOpinion: 55,
          jobsCreated: 50,
          taxRate: region.taxRate,
        },
        revenue: 0,
      };

      setMoney((m) => m - totalCost);
      setDatacenters((prev) => [...prev, newDC]);
      setConstructionSequences((prev) => [...prev, createConstructionSequence(newDC.id)]);
      setBuildDialogRegion(null);

      toast.success('Construction Started', {
        description: `Building datacenter in ${region.name}, ${region.country}`,
      });
    },
    [money]
  );

  const handleUpgradeGPU = useCallback(
    (dcId: string) => {
      const cost = 50000;
      if (money < cost) {
        toast.error('Insufficient funds');
        return;
      }

      setMoney((m) => m - cost);
      setDatacenters((prev) =>
        prev.map((dc) => {
          if (dc.id === dcId && dc.hardware.gpus < dc.hardware.maxGpus) {
            const newGpus = dc.hardware.gpus + 10;
            const newConsumption = dc.power.consumption + 5;
            const newRevenue = dc.revenue + 3000;
            const newJobs = dc.local.jobsCreated + 2;

            return {
              ...dc,
              hardware: { ...dc.hardware, gpus: newGpus },
              power: { ...dc.power, consumption: newConsumption },
              revenue: newRevenue,
              local: { ...dc.local, jobsCreated: newJobs },
            };
          }
          return dc;
        })
      );

      toast.success('GPU Cluster Added', { description: 'Performance increased' });
    },
    [money]
  );

  const handleUpgradeCPU = useCallback(
    (dcId: string) => {
      const cost = 30000;
      if (money < cost) {
        toast.error('Insufficient funds');
        return;
      }

      setMoney((m) => m - cost);
      setDatacenters((prev) =>
        prev.map((dc) => {
          if (dc.id === dcId && dc.hardware.cpus < dc.hardware.maxCpus) {
            const newCpus = dc.hardware.cpus + 15;
            const newConsumption = dc.power.consumption + 3;
            const newRevenue = dc.revenue + 1500;
            const newJobs = dc.local.jobsCreated + 1;

            return {
              ...dc,
              hardware: { ...dc.hardware, cpus: newCpus },
              power: { ...dc.power, consumption: newConsumption },
              revenue: newRevenue,
              local: { ...dc.local, jobsCreated: newJobs },
            };
          }
          return dc;
        })
      );

      toast.success('CPU Rack Added', { description: 'Capacity increased' });
    },
    [money]
  );

  const handleUpgradeSecurity = useCallback(
    (dcId: string, type: 'physical' | 'digital') => {
      const cost = 25000;
      if (money < cost) {
        toast.error('Insufficient funds');
        return;
      }

      setMoney((m) => m - cost);
      setDatacenters((prev) =>
        prev.map((dc) => {
          if (dc.id === dcId) {
            const increase = 20;
            return {
              ...dc,
              security: {
                ...dc.security,
                [type]: Math.min(100, dc.security[type] + increase),
                guards: type === 'physical' ? dc.security.guards + 5 : dc.security.guards,
              },
              local: {
                ...dc.local,
                publicOpinion: Math.min(100, dc.local.publicOpinion + 5),
              },
            };
          }
          return dc;
        })
      );

      toast.success(`${type === 'physical' ? 'Physical' : 'Digital'} Security Upgraded`);
    },
    [money]
  );

  const handleUpgradePower = useCallback(
    (dcId: string) => {
      const cost = 100000;
      if (money < cost) {
        toast.error('Insufficient funds');
        return;
      }

      setMoney((m) => m - cost);
      setDatacenters((prev) =>
        prev.map((dc) => {
          if (dc.id === dcId) {
            return {
              ...dc,
              power: { ...dc.power, capacity: dc.power.capacity + 50 },
            };
          }
          return dc;
        })
      );

      toast.success('Power Capacity Increased', { description: '+50 MW capacity' });
    },
    [money]
  );

  const handleResolveIncident = useCallback(
    (incidentId: string) => {
      const incident = incidents.find((i) => i.id === incidentId);
      if (!incident) return;

      const costs = { critical: 50000, high: 30000, medium: 15000, low: 5000 };
      const cost = costs[incident.severity];

      if (money < cost) {
        toast.error('Insufficient funds');
        return;
      }

      setMoney((m) => m - cost);
      setIncidents((prev) => prev.map((i) => (i.id === incidentId ? { ...i, resolved: true } : i)));
      setDatacenters((prev) =>
        prev.map((dc) => {
          if (dc.id === incident.datacenterId) {
            const hasOtherIncidents = incidents.some(
              (i) => i.datacenterId === dc.id && i.id !== incidentId && !i.resolved
            );
            return {
              ...dc,
              status: hasOtherIncidents ? 'under_threat' : 'operational',
              local: {
                ...dc.local,
                governmentApproval: Math.min(100, dc.local.governmentApproval + 5),
                publicOpinion: Math.min(100, dc.local.publicOpinion + 3),
              },
            };
          }
          return dc;
        })
      );

      toast.success('Incident Resolved', { description: 'Operations returning to normal' });
    },
    [money, incidents]
  );

  const selectedDatacenter = datacenters.find((dc) => dc.id === selectedId) || null;
  const totalRevenue = datacenters.filter((dc) => dc.status === 'operational').reduce((sum, dc) => sum + dc.revenue, 0);
  const totalJobs = datacenters.reduce((sum, dc) => sum + dc.local.jobsCreated, 0);
  const operationalCount = datacenters.filter((dc) => dc.status === 'operational').length;

  return (
    <div className="size-full bg-slate-950 text-slate-100 flex flex-col">
      {/* Status Bar */}
      <div className="bg-slate-900/90 border-b border-slate-700/50 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-xs text-slate-500">Capital</div>
                <div className="text-lg font-semibold text-green-400">${money.toLocaleString()}</div>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-700" />

            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-xs text-slate-500">Datacenters</div>
                <div className="text-lg font-semibold text-blue-400">{datacenters.length}</div>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-700" />

            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-xs text-slate-500">Daily Revenue</div>
                <div className="text-lg font-semibold text-green-400">+${totalRevenue.toLocaleString()}</div>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-700" />

            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <div>
                <div className="text-xs text-slate-500">Jobs Created</div>
                <div className="text-lg font-semibold text-yellow-400">{totalJobs}</div>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-500">Day</div>
            <div className="text-lg font-semibold text-slate-300">{gameDay}</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-12 gap-4 p-4 overflow-hidden">
        {/* Left Sidebar */}
        <div className="col-span-3 space-y-4 overflow-y-auto">
          <QuickActions
            onShowInfo={() => setShowInfo(true)}
            totalDatacenters={datacenters.length}
            operationalDatacenters={operationalCount}
            playerMoney={money}
          />
          <ConstructionManager sequences={constructionSequences} />
          <IncidentManager incidents={incidents} onResolve={handleResolveIncident} playerMoney={money} />
        </div>

        {/* Center - Map */}
        <div className="col-span-6 h-full">
          <GlobalMap
            datacenters={datacenters}
            regions={REGIONS}
            incidents={incidents}
            onDatacenterClick={setSelectedId}
            onRegionClick={setBuildDialogRegion}
            selectedId={selectedId}
          />
        </div>

        {/* Right Sidebar */}
        <div className="col-span-3 overflow-y-auto">
          <DataCenterPanel
            datacenter={selectedDatacenter}
            playerMoney={money}
            onUpgradeGPU={handleUpgradeGPU}
            onUpgradeCPU={handleUpgradeCPU}
            onUpgradeSecurity={handleUpgradeSecurity}
            onUpgradePower={handleUpgradePower}
          />
        </div>
      </div>

      {/* Build Dialog */}
      {buildDialogRegion && (
        <BuildDialog
          region={buildDialogRegion}
          onClose={() => setBuildDialogRegion(null)}
          onConfirm={handleBuildDatacenter}
          playerMoney={money}
        />
      )}

      {/* Info Panel */}
      {showInfo && <InfoPanel onClose={() => setShowInfo(false)} />}
    </div>
  );
}
