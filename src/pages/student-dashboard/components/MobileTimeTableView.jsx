import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MobileTimetableView = ({ timetableData, selectedBatch }) => {
  const [currentDayIndex, setCurrentDayIndex] = useState(0);

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const currentDay = weekDays?.[currentDayIndex];

  const timeSlots = [
    { id: 1, time: '09:00 AM - 10:00 AM' },
    { id: 2, time: '10:00 AM - 11:00 AM' },
    { id: 3, time: '11:00 AM - 12:00 PM' },
    { id: 4, time: '12:00 PM - 01:00 PM' },
    { id: 5, time: '01:00 PM - 02:00 PM' },
    { id: 6, time: '02:00 PM - 03:00 PM' },
    { id: 7, time: '03:00 PM - 04:00 PM' },
    { id: 8, time: '04:00 PM - 05:00 PM' },
    { id: 9, time: '05:00 PM - 06:00 PM' }
  ];

  const getDaySchedule = () => {
    return timeSlots?.map(slot => {
      const entry = timetableData?.find(
        item => item?.day === currentDay && item?.slotId === slot?.id && item?.batch === selectedBatch
      );
      return { ...slot, entry };
    });
  };

  const handlePrevDay = () => {
    setCurrentDayIndex((prev) => (prev === 0 ? weekDays?.length - 1 : prev - 1));
  };

  const handleNextDay = () => {
    setCurrentDayIndex((prev) => (prev === weekDays?.length - 1 ? 0 : prev + 1));
  };

  const schedule = getDaySchedule();

  return (
    <div className="bg-card rounded-lg border border-border shadow-soft">
      {/* Day Navigation */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrevDay}
            iconName="ChevronLeft"
            aria-label="Previous day"
          />
          <div className="text-center">
            <h2 className="text-lg font-semibold text-foreground">{currentDay}</h2>
            <p className="text-xs text-muted-foreground">Swipe to navigate</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNextDay}
            iconName="ChevronRight"
            aria-label="Next day"
          />
        </div>
      </div>
      {/* Schedule Cards */}
      <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
        {schedule?.map((slot) => {
          const isLunchBreak = slot?.id === 5;

          if (isLunchBreak) {
            return (
              <div
                key={slot?.id}
                className="p-4 rounded-lg bg-muted/50 border border-border"
              >
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Icon name="Utensils" size={18} />
                  <div className="text-center">
                    <div className="font-medium">Lunch Break</div>
                    <div className="text-xs">{slot?.time}</div>
                  </div>
                </div>
              </div>
            );
          }

          if (!slot?.entry) {
            return (
              <div
                key={slot?.id}
                className="p-4 rounded-lg border border-dashed border-border"
              >
                <div className="text-center text-muted-foreground">
                  <div className="text-sm font-medium mb-1">Free Period</div>
                  <div className="text-xs">{slot?.time}</div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={slot?.id}
              className={`p-4 rounded-lg border ${
                slot?.entry?.type === 'Lab' ?'bg-accent/10 border-accent/30' :'bg-card border-border'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-foreground">{slot?.entry?.subjectCode}</h3>
                  <p className="text-xs text-muted-foreground">{slot?.time}</p>
                </div>
                {slot?.entry?.type === 'Lab' && (
                  <span className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground">
                    Lab
                  </span>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="User" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-muted-foreground">Faculty:</span>
                  <span className="font-medium text-foreground">{slot?.entry?.facultyCode}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-muted-foreground">Room:</span>
                  <span className="text-foreground">{slot?.entry?.room}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MobileTimetableView;