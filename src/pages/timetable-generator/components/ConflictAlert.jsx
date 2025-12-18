import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConflictAlert = ({ conflicts, onResolve, onDismiss }) => {
  if (!conflicts || conflicts?.length === 0) {
    return null;
  }

  const getConflictIcon = (type) => {
    switch (type) {
      case 'faculty':
        return 'Users';
      case 'room':
        return 'Building2';
      case 'constraint':
        return 'AlertCircle';
      default:
        return 'AlertTriangle';
    }
  };

  const getConflictColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'var(--color-error)';
      case 'medium':
        return 'var(--color-warning)';
      default:
        return 'var(--color-accent)';
    }
  };

  return (
    <div className="bg-card border border-error rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 bg-error/10 border-b border-error flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-error/20">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Conflicts Detected</h3>
            <p className="text-sm text-muted-foreground">{conflicts?.length} scheduling conflict{conflicts?.length > 1 ? 's' : ''} found</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          iconName="X"
          iconSize={20}
          aria-label="Dismiss conflicts"
        />
      </div>
      <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
        {conflicts?.map((conflict, index) => (
          <div key={index} className="p-4 bg-muted/30 border border-border rounded-lg">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-md bg-card border border-border flex-shrink-0">
                <Icon 
                  name={getConflictIcon(conflict?.type)} 
                  size={16} 
                  color={getConflictColor(conflict?.severity)} 
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-foreground">{conflict?.title}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    conflict?.severity === 'high' ?'bg-error/10 text-error' 
                      : conflict?.severity === 'medium' ?'bg-warning/10 text-warning' :'bg-accent/10 text-accent'
                  }`}>
                    {conflict?.severity}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{conflict?.description}</p>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="Calendar" size={12} />
                  <span>{conflict?.day}</span>
                  <span>•</span>
                  <Icon name="Clock" size={12} />
                  <span>{conflict?.slot}</span>
                </div>

                {conflict?.suggestion && (
                  <div className="mt-3 p-3 bg-card border border-border rounded-md">
                    <div className="flex items-start gap-2">
                      <Icon name="Lightbulb" size={14} color="var(--color-accent)" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-foreground mb-1">Suggestion:</p>
                        <p className="text-xs text-muted-foreground">{conflict?.suggestion}</p>
                      </div>
                    </div>
                  </div>
                )}

                {conflict?.autoResolvable && (
                  <div className="flex gap-2 mt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onResolve(conflict?.id, 'auto')}
                      iconName="Wand2"
                      iconPosition="left"
                    >
                      Auto Resolve
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onResolve(conflict?.id, 'manual')}
                      iconName="Edit"
                      iconPosition="left"
                    >
                      Manual Fix
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConflictAlert;
