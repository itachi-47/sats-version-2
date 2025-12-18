import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingsModal = ({ isOpen, onClose, room, bookings }) => {
  if (!isOpen || !room) return null;

  const timeSlots = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '01:00 PM - 02:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM',
    '05:00 PM - 06:00 PM'
  ];

  const getBookingForSlot = (slot) => {
    return bookings?.find(b => b?.timeSlot === slot);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Current Bookings</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Room {room?.roomNumber} - {new Date()?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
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
          <div className="space-y-3">
            {timeSlots?.map((slot, index) => {
              const booking = getBookingForSlot(slot);
              const isLunchBreak = slot === '12:00 PM - 01:00 PM';

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    isLunchBreak
                      ? 'bg-muted border-border'
                      : booking
                      ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' :'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon
                        name={isLunchBreak ? 'Coffee' : booking ? 'Lock' : 'Unlock'}
                        size={20}
                        color={
                          isLunchBreak
                            ? 'var(--color-muted-foreground)'
                            : booking
                            ? 'var(--color-error)'
                            : 'var(--color-success)'
                        }
                      />
                      <div>
                        <p className="font-medium text-foreground">{slot}</p>
                        {isLunchBreak ? (
                          <p className="text-sm text-muted-foreground">Lunch Break</p>
                        ) : booking ? (
                          <div className="text-sm text-muted-foreground">
                            <p>{booking?.subject} ({booking?.subjectCode})</p>
                            <p>Faculty: {booking?.faculty}</p>
                            <p>Batch: {booking?.batch}</p>
                          </div>
                        ) : (
                          <p className="text-sm text-success">Available</p>
                        )}
                      </div>
                    </div>
                    {booking && (
                      <span className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-md text-xs font-medium">
                        Occupied
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded" />
                  <span className="text-muted-foreground">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded" />
                  <span className="text-muted-foreground">Occupied</span>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingsModal;