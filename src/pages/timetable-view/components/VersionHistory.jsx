import React from 'react';
import Icon from '../../../components/AppIcon';

const VersionHistory = () => {
  const versions = [
    {
      id: 1,
      version: 'v3.0',
      date: '2025-12-17',
      time: '14:30',
      author: 'Admin User',
      changes: 'Updated CS-A batch schedule, resolved faculty conflicts',
      status: 'current'
    },
    {
      id: 2,
      version: 'v2.5',
      date: '2025-12-15',
      time: '10:15',
      author: 'Admin User',
      changes: 'Added new subject allocations for IT department',
      status: 'archived'
    },
    {
      id: 3,
      version: 'v2.0',
      date: '2025-12-10',
      time: '16:45',
      author: 'System Admin',
      changes: 'Complete timetable regeneration with new constraints',
      status: 'archived'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Icon name="Clock" size={20} />
          Version History
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Track changes and compare different timetable versions
        </p>
      </div>

      <div className="divide-y divide-border">
        {versions?.map(version => (
          <div key={version?.id} className="p-4 hover:bg-muted/30 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  version?.status === 'current' ?'bg-green-50 text-green-700' :'bg-gray-50 text-gray-700'
                }`}>
                  {version?.version}
                </span>
                {version?.status === 'current' && (
                  <span className="flex items-center gap-1 px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                    <Icon name="Check" size={12} />
                    Current
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-accent rounded transition-colors" title="View Details">
                  <Icon name="Eye" size={16} className="text-muted-foreground" />
                </button>
                <button className="p-1 hover:bg-accent rounded transition-colors" title="Compare">
                  <Icon name="GitCompare" size={16} className="text-muted-foreground" />
                </button>
                {version?.status !== 'current' && (
                  <button className="p-1 hover:bg-accent rounded transition-colors" title="Restore">
                    <Icon name="RotateCcw" size={16} className="text-muted-foreground" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Calendar" size={14} className="text-muted-foreground" />
                <span className="text-foreground">{version?.date}</span>
                <Icon name="Clock" size={14} className="text-muted-foreground ml-2" />
                <span className="text-foreground">{version?.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Icon name="User" size={14} className="text-muted-foreground" />
                <span className="text-foreground">{version?.author}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">{version?.changes}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border bg-muted/10">
        <button className="w-full px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded transition-colors">
          View All Versions
        </button>
      </div>
    </div>
  );
};

export default VersionHistory;