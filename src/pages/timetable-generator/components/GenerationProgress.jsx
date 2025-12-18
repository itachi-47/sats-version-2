import React from 'react';
import Icon from '../../../components/AppIcon';

const GenerationProgress = ({ isGenerating, progress, currentStep }) => {
  if (!isGenerating) {
    return null;
  }

  const steps = [
    { id: 'validate', label: 'Validating Configuration', icon: 'CheckCircle2' },
    { id: 'initialize', label: 'Initializing Algorithm', icon: 'Settings' },
    { id: 'assign', label: 'Assigning Subjects', icon: 'BookOpen' },
    { id: 'resolve', label: 'Resolving Conflicts', icon: 'AlertTriangle' },
    { id: 'optimize', label: 'Optimizing Schedule', icon: 'Sparkles' },
    { id: 'finalize', label: 'Finalizing Timetable', icon: 'Check' }
  ];

  const currentStepIndex = steps?.findIndex(s => s?.id === currentStep);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 animate-pulse">
            <Icon name="Cpu" size={32} color="var(--color-primary)" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Generating Timetable</h3>
          <p className="text-sm text-muted-foreground">Please wait while we create your schedule...</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm font-medium text-primary">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps?.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isPending = index > currentStepIndex;

            return (
              <div 
                key={step?.id}
                className={`flex items-center gap-3 p-3 rounded-md transition-all ${
                  isCurrent ? 'bg-primary/10 border border-primary' : 'bg-muted/30'
                }`}
              >
                <div className={`flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0 ${
                  isCompleted 
                    ? 'bg-success text-success-foreground' 
                    : isCurrent 
                    ? 'bg-primary text-primary-foreground animate-pulse' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {isCompleted ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <Icon name={step?.icon} size={16} />
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  isCurrent ? 'text-foreground' : isPending ? 'text-muted-foreground' : 'text-foreground'
                }`}>
                  {step?.label}
                </span>
                {isCurrent && (
                  <div className="ml-auto">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-3 bg-accent/10 border border-accent rounded-md">
          <div className="flex items-start gap-2">
            <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              This process may take a few moments depending on the complexity of your constraints and the number of subjects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationProgress;