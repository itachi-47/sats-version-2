import React from 'react';
import Icon from '../../../components/AppIcon';

const TimetableViewGrid = ({ schedule, selectedBatch, batches, viewMode }) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '11:30-12:30', '13:30-14:30', '14:30-15:30'];

  const displayBatch = selectedBatch === 'all' ? batches?.[0]?.id : selectedBatch;
  const batchSchedule = schedule?.[displayBatch] || {};

  const getSubjectTypeColor = (type) => {
    switch (type) {
      case 'Lab': return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'Theory': return 'bg-green-50 border-green-200 text-green-900';
      case 'Seminar': return 'bg-purple-50 border-purple-200 text-purple-900';
      case 'Project': return 'bg-orange-50 border-orange-200 text-orange-900';
      default: return 'bg-gray-50 border-gray-200 text-gray-900';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft overflow-hidden">
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {selectedBatch === 'all' 
                ? `${batches?.find(b => b?.id === displayBatch)?.name} (Preview)` 
                : batches?.find(b => b?.id === displayBatch)?.name}
            </h3>
            <p className="text-sm text-muted-foreground">Academic Week Schedule</p>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              Lab
            </span>
            <span className="flex items-center gap-1 px-2 py-1 text-xs bg-green-50 text-green-700 rounded">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              Theory
            </span>
            <span className="flex items-center gap-1 px-2 py-1 text-xs bg-purple-50 text-purple-700 rounded">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              Seminar
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-6 border-b border-border bg-muted/20">
            <div className="p-3 text-sm font-semibold text-foreground border-r border-border">
              Time
            </div>
            {days?.map(day => (
              <div key={day} className="p-3 text-sm font-semibold text-foreground text-center border-r border-border last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          <div className="divide-y divide-border">
            {timeSlots?.map((slot, slotIndex) => (
              <div key={slotIndex} className="grid grid-cols-6 min-h-[120px]">
                <div className="p-3 text-xs font-medium text-muted-foreground border-r border-border bg-muted/10 flex items-start">
                  <Icon name="Clock" size={14} className="mr-1 mt-0.5" />
                  {slot}
                </div>
                {days?.map(day => {
                  const dayClasses = batchSchedule?.[day] || [];
                  const classInSlot = dayClasses?.find(c => c?.time === slot);

                  return (
                    <div key={day} className="p-2 border-r border-border last:border-r-0 hover:bg-muted/30 transition-colors">
                      {classInSlot ? (
                        <div className={`p-3 rounded-lg border h-full ${getSubjectTypeColor(classInSlot?.type)}`}>
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="text-sm font-semibold leading-tight">{classInSlot?.subject}</h4>
                            <span className="text-xs px-1.5 py-0.5 bg-white/50 rounded">
                              {classInSlot?.type}
                            </span>
                          </div>
                          <div className="space-y-1 mt-2">
                            <div className="flex items-center gap-1 text-xs">
                              <Icon name="User" size={12} />
                              <span className="truncate">{classInSlot?.faculty}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs">
                              <Icon name="MapPin" size={12} />
                              <span>{classInSlot?.room}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-muted-foreground/30">
                          <Icon name="Minus" size={16} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border bg-muted/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Showing {Object.values(batchSchedule)?.flat()?.length || 0} classes for selected batch
          </span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm border border-border rounded hover:bg-accent transition-colors">
              <Icon name="Printer" size={14} className="inline mr-1" />
              Print
            </button>
            <button className="px-3 py-1.5 text-sm border border-border rounded hover:bg-accent transition-colors">
              <Icon name="Share2" size={14} className="inline mr-1" />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableViewGrid;