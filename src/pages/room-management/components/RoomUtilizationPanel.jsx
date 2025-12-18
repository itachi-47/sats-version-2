import React from 'react';
import Icon from '../../../components/AppIcon';

const RoomUtilizationPanel = ({ utilizationData }) => {
  const getUtilizationColor = (percentage) => {
    if (percentage >= 80) return 'text-red-600 dark:text-red-400';
    if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Room Utilization Overview</h2>
        <Icon name="BarChart3" size={20} color="var(--color-primary)" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Building2" size={18} color="var(--color-primary)" />
            <p className="text-sm text-muted-foreground">Total Rooms</p>
          </div>
          <p className="text-2xl font-bold text-foreground">{utilizationData?.totalRooms}</p>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Calendar" size={18} color="var(--color-success)" />
            <p className="text-sm text-muted-foreground">Available Now</p>
          </div>
          <p className="text-2xl font-bold text-success">{utilizationData?.availableRooms}</p>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="TrendingUp" size={18} color="var(--color-accent)" />
            <p className="text-sm text-muted-foreground">Avg. Utilization</p>
          </div>
          <p className={`text-2xl font-bold ${getUtilizationColor(utilizationData?.avgUtilization)}`}>
            {utilizationData?.avgUtilization}%
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">Utilization by Room Type</h3>
        {utilizationData?.byType?.map((type, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground font-medium">{type?.name}</span>
              <span className={`font-semibold ${getUtilizationColor(type?.percentage)}`}>
                {type?.percentage}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  type?.percentage >= 80
                    ? 'bg-red-600 dark:bg-red-400'
                    : type?.percentage >= 60
                    ? 'bg-yellow-600 dark:bg-yellow-400' :'bg-green-600 dark:bg-green-400'
                }`}
                style={{ width: `${type?.percentage}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {type?.occupied} of {type?.total} rooms occupied
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>Peak hours: {utilizationData?.peakHours}</span>
        </div>
      </div>
    </div>
  );
};

export default RoomUtilizationPanel;