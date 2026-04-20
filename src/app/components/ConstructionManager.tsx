import { ConstructionSequence } from '../types/game';
import { CheckCircle, Circle, Clock } from 'lucide-react';

interface ConstructionManagerProps {
  sequences: ConstructionSequence[];
}

export function ConstructionManager({ sequences }: ConstructionManagerProps) {
  if (sequences.length === 0) {
    return (
      <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-6 text-center">
        <div className="text-slate-500 text-sm">No active construction projects</div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-4">
      <h3 className="font-semibold text-slate-300 mb-4 pb-2 border-b border-slate-700/50">
        CONSTRUCTION SEQUENCES
      </h3>

      <div className="space-y-4">
        {sequences.map((sequence) => {
          const currentStep = sequence.steps[sequence.currentStep];

          return (
            <div key={sequence.id} className="bg-slate-950/50 rounded-lg p-3 border border-slate-800/50">
              <div className="text-sm font-semibold text-blue-400 mb-3">
                Datacenter Construction
              </div>

              <div className="space-y-2">
                {sequence.steps.map((step, index) => {
                  const isCurrent = index === sequence.currentStep;
                  const isComplete = step.completed;
                  const isPending = index > sequence.currentStep;

                  return (
                    <div
                      key={step.id}
                      className={`flex items-start gap-3 p-2 rounded ${
                        isCurrent ? 'bg-yellow-950/30 border border-yellow-800/30' : ''
                      }`}
                    >
                      <div className="mt-0.5">
                        {isComplete && <CheckCircle className="w-4 h-4 text-green-500" />}
                        {isCurrent && <Clock className="w-4 h-4 text-yellow-500 animate-pulse" />}
                        {isPending && <Circle className="w-4 h-4 text-slate-600" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-medium ${
                          isComplete ? 'text-green-400' :
                          isCurrent ? 'text-yellow-400' :
                          'text-slate-500'
                        }`}>
                          {step.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{step.description}</div>
                        <div className="flex gap-4 mt-1 text-xs">
                          <span className="text-slate-600">
                            Duration: {Math.floor(step.duration / 60)}m {step.duration % 60}s
                          </span>
                          <span className="text-yellow-500">
                            Cost: ${step.cost.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Progress: {sequence.steps.filter(s => s.completed).length}/{sequence.steps.length} steps</span>
                  <span>
                    {currentStep && !currentStep.completed && `Next: ${Math.floor(currentStep.duration / 60)}m ${currentStep.duration % 60}s`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
