export interface DataCenter {
  id: string;
  name: string;
  location: {
    city: string;
    country: string;
    x: number;
    y: number;
  };
  status: 'planning' | 'construction' | 'operational' | 'under_threat';
  construction: {
    phase: 'utilities' | 'foundation' | 'building' | 'equipment' | 'complete';
    progress: number;
  };
  hardware: {
    gpus: number;
    cpus: number;
    maxGpus: number;
    maxCpus: number;
  };
  power: {
    type: 'grid' | 'solar' | 'nuclear' | 'hybrid';
    consumption: number;
    capacity: number;
    cost: number;
  };
  security: {
    physical: number;
    digital: number;
    guards: number;
  };
  local: {
    governmentApproval: number;
    publicOpinion: number;
    jobsCreated: number;
    taxRate: number;
  };
  revenue: number;
}

export interface ConstructionSequence {
  id: string;
  datacenterId: string;
  steps: ConstructionStep[];
  currentStep: number;
}

export interface ConstructionStep {
  id: string;
  name: string;
  description: string;
  duration: number;
  cost: number;
  completed: boolean;
  requires?: string[];
}

export interface Incident {
  id: string;
  type: 'protest' | 'cyberattack' | 'power_outage' | 'inspection' | 'equipment_failure';
  severity: 'low' | 'medium' | 'high' | 'critical';
  datacenterId: string;
  description: string;
  timestamp: number;
  resolved: boolean;
}

export interface Region {
  id: string;
  name: string;
  country: string;
  x: number;
  y: number;
  powerCost: number;
  laborCost: number;
  taxRate: number;
  regulationLevel: 'low' | 'medium' | 'high';
  available: boolean;
}

export interface GlobalEvent {
  id: string;
  title: string;
  description: string;
  impact: string;
  timestamp: number;
  type: 'economic' | 'political' | 'environmental' | 'tech';
}