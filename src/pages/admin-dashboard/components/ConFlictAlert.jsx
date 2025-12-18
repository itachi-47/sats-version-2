import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConflictAlert = ({ conflicts, onResolve }) => {
  if (!conflicts || conflicts?.length === 0) {
    return null;
  }

  return (
    <div className="bg-card border-l-4 border-l-error rounded-lg p-6 shadow-soft mb-6">
      <div className="flex items-start gap-4">
        <div 
          className="flex items-center justify-center w-12 h-12 rounded-lg flex-shrink-0"
          style={{ backgroundColor: 'var(--color-error)15' }}
        >
          <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Scheduling Conflicts Detected
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {conflicts?.length} conflict{conflicts?.length > 1 ? 's' : ''} require{conflicts?.length === 1 ? 's' : ''} immediate attention
          </p>
          <div className="space-y-3 mb-4">
            {conflicts?.slice(0, 3)?.map((conflict) => (
              <div key={conflict?.id} className="flex items-start gap-3 p-3 bg-muted rounded-md">
                <Icon name="AlertCircle" size={16} color="var(--color-error)" className="mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{conflict?.type}</p>
                  <p className="text-xs text-muted-foreground mt-1">{conflict?.description}</p>
                </div>
              </div>
            ))}
          </div>
          {conflicts?.length > 3 && (
            <p className="text-sm text-muted-foreground mb-4">
              +{conflicts?.length - 3} more conflict{conflicts?.length - 3 > 1 ? 's' : ''}
            </p>
          )}
          <Button 
            variant="destructive" 
            size="sm"
            iconName="Wrench"
            iconPosition="left"
            onClick={onResolve}
          >
            Resolve Conflicts
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConflictAlert;