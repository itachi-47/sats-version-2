import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationBanner = ({ notifications, onDismiss }) => {
  if (!notifications || notifications?.length === 0) {
    return null;
  }

  const getNotificationStyle = (type) => {
    switch (type) {
      case 'update':
        return 'bg-accent/10 border-accent/30 text-accent';
      case 'warning':
        return 'bg-warning/10 border-warning/30 text-warning';
      case 'info':
        return 'bg-primary/10 border-primary/30 text-primary';
      default:
        return 'bg-muted border-border text-muted-foreground';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'update':
        return 'Bell';
      case 'warning':
        return 'AlertTriangle';
      case 'info':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  return (
    <div className="space-y-3">
      {notifications?.map((notification) => (
        <div
          key={notification?.id}
          className={`p-4 rounded-lg border ${getNotificationStyle(notification?.type)} flex items-start gap-3`}
        >
          <Icon name={getNotificationIcon(notification?.type)} size={20} />
          <div className="flex-1">
            <h3 className="font-semibold text-sm mb-1">{notification?.title}</h3>
            <p className="text-sm opacity-90">{notification?.message}</p>
            {notification?.timestamp && (
              <p className="text-xs opacity-70 mt-2">{notification?.timestamp}</p>
            )}
          </div>
          {onDismiss && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDismiss(notification?.id)}
              iconName="X"
              className="shrink-0"
              aria-label="Dismiss notification"
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default NotificationBanner;