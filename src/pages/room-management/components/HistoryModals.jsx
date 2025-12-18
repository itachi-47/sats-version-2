import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HistoryModal = ({ isOpen, onClose, room, history }) => {
  if (!isOpen || !room) return null;

  const getActionIcon = (action) => {
    const icons = {
      'Created': 'Plus',
      'Updated': 'Edit',
      'Booking Added': 'Calendar',
      'Booking Removed': 'CalendarX',
      'Capacity Changed': 'Users'
    };
    return icons?.[action] || 'Activity';
  };

  const getActionColor = (action) => {
    const colors = {
      'Created': 'text-green-600 dark:text-green-400',
      'Updated': 'text-blue-600 dark:text-blue-400',
      'Booking Added': 'text-purple-600 dark:text-purple-400',
      'Booking Removed': 'text-orange-600 dark:text-orange-400',
      'Capacity Changed': 'text-yellow-600 dark:text-yellow-400'
    };
    return colors?.[action] || 'text-gray-600';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Room History</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Activity log for Room {room?.roomNumber}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-md transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {history?.map((entry, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`p-2 rounded-full bg-muted ${getActionColor(entry?.action)}`}>
                    <Icon name={getActionIcon(entry?.action)} size={16} />
                  </div>
                  {index < history?.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>

                <div className="flex-1 pb-6">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-medium text-foreground">{entry?.action}</h3>
                    <span className="text-xs text-muted-foreground">{entry?.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{entry?.description}</p>
                  {entry?.details && (
                    <div className="bg-muted rounded-md p-3 text-sm">
                      <p className="text-foreground">{entry?.details}</p>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">By: {entry?.user}</p>
                </div>
              </div>
            ))}
          </div>

          {history?.length === 0 && (
            <div className="text-center py-12">
              <Icon name="History" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <p className="text-muted-foreground">No history available for this room</p>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-border flex justify-end">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;