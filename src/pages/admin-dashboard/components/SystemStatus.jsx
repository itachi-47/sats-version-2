import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = ({ status }) => {
  const getStatusColor = (health) => {
    const colorMap = {
      excellent: 'var(--color-success)',
      good: 'var(--color-accent)',
      warning: 'var(--color-warning)',
      critical: 'var(--color-error)'
    };
    return colorMap?.[health] || 'var(--color-muted-foreground)';
  };

  const getStatusIcon = (health) => {
    const iconMap = {
      excellent: 'CheckCircle2',
      good: 'CheckCircle',
      warning: 'AlertCircle',
      critical: 'XCircle'
    };
    return iconMap?.[health] || 'Circle';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">System Status</h2>
        <div className="flex items-center gap-2">
          <div 
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: getStatusColor(status?.overall) }}
          />
          <span className="text-sm font-medium text-foreground capitalize">{status?.overall}</span>
        </div>
      </div>
      <div className="space-y-4">
        {status?.components?.map((component, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-md">
            <div className="flex items-center gap-3">
              <Icon 
                name={getStatusIcon(component?.health)} 
                size={20} 
                color={getStatusColor(component?.health)} 
              />
              <div>
                <p className="text-sm font-medium text-foreground">{component?.name}</p>
                <p className="text-xs text-muted-foreground">{component?.description}</p>
              </div>
            </div>
            <span 
              className="text-xs font-medium px-2 py-1 rounded"
              style={{ 
                backgroundColor: `${getStatusColor(component?.health)}15`,
                color: getStatusColor(component?.health)
              }}
            >
              {component?.status}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last Updated</span>
          <span className="text-foreground font-medium">{status?.lastUpdated}</span>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;