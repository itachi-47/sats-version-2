import React from 'react';
import Icon from '../../../components/AppIcon';

const TimetableGrid = ({ timetableData, selectedBatch, currentWeek }) => {
  const timeSlots = [
    { id: 1, time: '09:00 AM - 10:00 AM', label: '09:00 AM' },
    { id: 2, time: '10:00 AM - 11:00 AM', label: '10:00 AM' },
    { id: 3, time: '11:00 AM - 12:00 PM', label: '11:00 AM' },
    { id: 4, time: '12:00 PM - 01:00 PM', label: '12:00 PM' },
    { id: 5, time: '01:00 PM - 02:00 PM', label: 'Lunch Break' },
    { id: 6, time: '02:00 PM - 03:00 PM', label: '02:00 PM' },
    { id: 7, time: '03:00 PM - 04:00 PM', label: '03:00 PM' },
    { id: 8, time: '04:00 PM - 05:00 PM', label: '04:00 PM' },
    { id: 9, time: '05:00 PM - 06:00 PM', label: '05:00 PM' }
  ];

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const getCellContent = (day, slotId) => {
    const entry = timetableData?.find(
      item => item?.day === day && item?.slotId === slotId && item?.batch === selectedBatch
    );
    return entry;
  };

  const isLunchBreak = (slotId) => slotId === 5;

  return (
    <div className="w-full overflow-x-auto bg-card rounded-lg border border-border shadow-elevation">
      <div className="min-w-[800px]">
        {/* Header Row */}
        <div className="grid grid-cols-[120px_repeat(5,1fr)] bg-primary text-primary-foreground">
          <div className="p-4 font-semibold border-r border-primary-foreground/20 flex items-center justify-center">
            <Icon name="Clock" size={18} className="mr-2" />
            Time
          </div>
          {weekDays?.map((day) => (
            <div key={day} className="p-4 font-semibold text-center border-r border-primary-foreground/20 last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Time Slots Rows */}
        {timeSlots?.map((slot) => (
          <div
            key={slot?.id}
            className={`grid grid-cols-[120px_repeat(5,1fr)] border-b border-border last:border-b-0 ${
              isLunchBreak(slot?.id) ? 'bg-muted/50' : 'bg-card'
            }`}
          >
            {/* Time Column */}
            <div className="p-4 font-medium text-sm border-r border-border flex items-center justify-center text-muted-foreground">
              {slot?.label}
            </div>

            {/* Day Columns */}
            {weekDays?.map((day) => {
              const content = getCellContent(day, slot?.id);
              
              if (isLunchBreak(slot?.id)) {
                return (
                  <div
                    key={`${day}-${slot?.id}`}
                    className="p-4 border-r border-border last:border-r-0 flex items-center justify-center"
                  >
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Icon name="Utensils" size={16} />
                      <span className="text-sm font-medium">Lunch Break</span>
                    </div>
                  </div>
                );
              }

              if (!content) {
                return (
                  <div
                    key={`${day}-${slot?.id}`}
                    className="p-4 border-r border-border last:border-r-0 flex items-center justify-center text-muted-foreground/50"
                  >
                    <span className="text-xs">Free Period</span>
                  </div>
                );
              }

              return (
                <div
                  key={`${day}-${slot?.id}`}
                  className={`p-3 border-r border-border last:border-r-0 ${
                    content?.type === 'Lab' ? 'bg-accent/10' : 'bg-card'
                  } hover:bg-muted/50 transition-colors duration-200`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-foreground">
                        {content?.subjectCode}
                      </span>
                      {content?.type === 'Lab' && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                          Lab
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Icon name="User" size={12} />
                      <span>{content?.facultyCode}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Icon name="MapPin" size={12} />
                      <span>{content?.room}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimetableGrid;