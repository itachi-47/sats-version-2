import React from 'react';
import Icon from '../../../components/AppIcon';

const ConflictDetails = ({ conflicts }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-50 border-red-200 text-red-900';
      case 'medium': return 'bg-orange-50 border-orange-200 text-orange-900';
      case 'low': return 'bg-yellow-50 border-yellow-200 text-yellow-900';
      default: return 'bg-gray-50 border-gray-200 text-gray-900';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'AlertCircle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft mb-6">
      <div className="p-4 border-b border-border bg-red-50/50">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Icon name="AlertTriangle" size={20} className="text-red-600" />
          Scheduling Conflicts ({conflicts?.length})
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          The following conflicts require immediate attention and resolution
        </p>
      </div>

      <div className="divide-y divide-border">
        {conflicts?.map(conflict => (
          <div key={conflict?.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded ${getSeverityColor(conflict?.severity)}`}>
                <Icon name={getSeverityIcon(conflict?.severity)} size={20} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{conflict?.type}</h4>
                    <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded mt-1 ${getSeverityColor(conflict?.severity)}`}>
                      {conflict?.severity?.toUpperCase()} PRIORITY
                    </span>
                  </div>
                </div>

                <p className="text-sm text-foreground mb-2">{conflict?.description}</p>

                <div className="space-y-1 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-2">
                    <Icon name="Clock" size={12} />
                    <span>Time Slot: {conflict?.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Users" size={12} />
                    <span>Affected Batches: {conflict?.affected?.join(', ')}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="px-3 py-1.5 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
                    <Icon name="Edit" size={12} className="inline mr-1" />
                    Resolve Conflict
                  </button>
                  <button className="px-3 py-1.5 text-xs border border-border rounded hover:bg-accent transition-colors">
                    <Icon name="Eye" size={12} className="inline mr-1" />
                    View Details
                  </button>
                  <button className="px-3 py-1.5 text-xs border border-border rounded hover:bg-accent transition-colors">
                    <Icon name="Lightbulb" size={12} className="inline mr-1" />
                    Suggestions
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConflictDetails;