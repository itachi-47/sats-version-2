import React from 'react';
import Icon from '../../../components/AppIcon';

const AcademicCalendar = ({ events }) => {
  const getEventIcon = (type) => {
    switch (type) {
      case 'exam':
        return 'FileText';
      case 'holiday':
        return 'Calendar';
      case 'assignment':
        return 'ClipboardList';
      case 'event':
        return 'Star';
      default:
        return 'Calendar';
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'exam':
        return 'bg-error/10 text-error border-error/20';
      case 'holiday':
        return 'bg-success/10 text-success border-success/20';
      case 'assignment':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'event':
        return 'bg-accent/10 text-accent border-accent/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-soft">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name="CalendarDays" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Academic Calendar</h2>
            <p className="text-sm text-muted-foreground">Upcoming events and important dates</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {events?.map((event) => (
            <div
              key={event?.id}
              className={`p-4 rounded-lg border ${getEventColor(event?.type)} transition-all duration-200 hover:shadow-soft`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <Icon name={getEventIcon(event?.type)} size={18} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">{event?.title}</h3>
                  <p className="text-xs opacity-80 mb-2">{event?.description}</p>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <Icon name="Calendar" size={12} />
                      <span>{event?.date}</span>
                    </div>
                    {event?.time && (
                      <div className="flex items-center gap-1">
                        <Icon name="Clock" size={12} />
                        <span>{event?.time}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AcademicCalendar;