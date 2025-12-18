import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoomTable = ({ rooms, onEdit, onViewBookings, onViewHistory }) => {
  const getTypeColor = (type) => {
    const colors = {
      'Classroom': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Lab': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Seminar': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    };
    return colors?.[type] || 'bg-gray-100 text-gray-800';
  };

  const getAvailabilityIcon = (status) => {
    const icons = {
      'Available': { name: 'CheckCircle2', color: 'text-green-600 dark:text-green-400' },
      'Occupied': { name: 'XCircle', color: 'text-red-600 dark:text-red-400' },
      'Partially Booked': { name: 'AlertCircle', color: 'text-yellow-600 dark:text-yellow-400' }
    };
    return icons?.[status] || { name: 'Circle', color: 'text-gray-600' };
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-muted border-b border-border">
            <th className="text-left p-4 text-sm font-semibold text-foreground">Room Number</th>
            <th className="text-left p-4 text-sm font-semibold text-foreground">Type</th>
            <th className="text-left p-4 text-sm font-semibold text-foreground">Capacity</th>
            <th className="text-left p-4 text-sm font-semibold text-foreground">Equipment</th>
            <th className="text-left p-4 text-sm font-semibold text-foreground">Current Bookings</th>
            <th className="text-left p-4 text-sm font-semibold text-foreground">Availability</th>
            <th className="text-right p-4 text-sm font-semibold text-foreground">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms?.map((room) => {
            const availIcon = getAvailabilityIcon(room?.availability);
            return (
              <tr key={room?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                <td className="p-4">
                  <span className="font-medium text-foreground">{room?.roomNumber}</span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${getTypeColor(room?.type)}`}>
                    {room?.type}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Icon name="Users" size={16} />
                    <span>{room?.capacity}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1 max-w-xs">
                    {room?.equipment && room?.equipment?.length > 0 ? (
                      room?.equipment?.slice(0, 2)?.map((item, index) => (
                        <span key={index} className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs">
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">None</span>
                    )}
                    {room?.equipment && room?.equipment?.length > 2 && (
                      <span className="text-xs text-muted-foreground">+{room?.equipment?.length - 2}</span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">{room?.currentBookings} slots</span>
                </td>
                <td className="p-4">
                  <div className={`flex items-center gap-2 ${availIcon?.color}`}>
                    <Icon name={availIcon?.name} size={18} />
                    <span className="text-sm font-medium">{room?.availability}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(room)}
                      iconName="Edit"
                      aria-label="Edit room"
                    />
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
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default RoomTable;