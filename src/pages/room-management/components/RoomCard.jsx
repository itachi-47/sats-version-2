import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoomCard = ({ room, onEdit, onViewBookings, onViewHistory }) => {
  const getTypeColor = (type) => {
    const colors = {
      'Classroom': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Lab': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Seminar': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    };
    return colors?.[type] || 'bg-gray-100 text-gray-800';
  };

  const getAvailabilityColor = (status) => {
    const colors = {
      'Available': 'text-green-600 dark:text-green-400',
      'Occupied': 'text-red-600 dark:text-red-400',
      'Partially Booked': 'text-yellow-600 dark:text-yellow-400'
    };
    return colors?.[status] || 'text-gray-600';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-soft hover:shadow-elevation transition-smooth">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-foreground">{room?.roomNumber}</h3>
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getTypeColor(room?.type)}`}>
              {room?.type}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Icon name="Users" size={16} />
              <span>Capacity: {room?.capacity}</span>
            </div>
            <div className={`flex items-center gap-1 font-medium ${getAvailabilityColor(room?.availability)}`}>
              <Icon name="Circle" size={12} />
              <span>{room?.availability}</span>
            </div>
          </div>
        </div>
      </div>
      {room?.equipment && room?.equipment?.length > 0 && (
        <div className="mb-3 pb-3 border-b border-border">
          <p className="text-xs text-muted-foreground mb-1">Equipment:</p>
          <div className="flex flex-wrap gap-1">
            {room?.equipment?.map((item, index) => (
              <span key={index} className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="mb-3">
        <p className="text-xs text-muted-foreground mb-1">Current Bookings:</p>
        <p className="text-sm font-medium text-foreground">{room?.currentBookings} slots booked today</p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(room)}
          iconName="Edit"
          iconPosition="left"
          className="flex-1"
        >
          Edit
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onViewBookings(room)}
          iconName="Calendar"
          aria-label="View bookings"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onViewHistory(room)}
          iconName="History"
          aria-label="View history"
        />
      </div>
    </div>
  );
};

export default RoomCard;