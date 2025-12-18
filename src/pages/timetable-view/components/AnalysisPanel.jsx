import React from 'react';
import Icon from '../../../components/AppIcon';

const AnalysisPanel = ({ statistics }) => {
  const stats = [
    {
      label: 'Total Classes',
      value: statistics?.totalClasses,
      icon: 'BookOpen',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Faculty Utilization',
      value: `${statistics?.facultyUtilization}%`,
      icon: 'Users',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Room Utilization',
      value: `${statistics?.roomUtilization}%`,
      icon: 'Building2',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Active Conflicts',
      value: statistics?.conflicts,
      icon: 'AlertTriangle',
      color: statistics?.conflicts > 0 ? 'text-red-600' : 'text-gray-600',
      bgColor: statistics?.conflicts > 0 ? 'bg-red-50' : 'bg-gray-50'
    },
    {
      label: 'Weekly Hours',
      value: statistics?.weeklyHours,
      icon: 'Clock',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="BarChart2" size={20} />
          Timetable Analytics
        </h3>

        <div className="space-y-3">
          {stats?.map((stat, index) => (
            <div key={index} className={`p-3 rounded-lg ${stat?.bgColor}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-700">{stat?.label}</span>
                <Icon name={stat?.icon} size={16} className={stat?.color} />
              </div>
              <p className={`text-2xl font-bold ${stat?.color}`}>{stat?.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Icon name="TrendingUp" size={16} />
          Optimization Suggestions
        </h4>
        <ul className="space-y-2 text-xs text-muted-foreground">
          <li className="flex items-start gap-2">
            <Icon name="CheckCircle" size={14} className="text-green-600 mt-0.5" />
            <span>Faculty workload is well balanced</span>
          </li>
          <li className="flex items-start gap-2">
            <Icon name="AlertCircle" size={14} className="text-orange-600 mt-0.5" />
            <span>Room Lab-301 has higher utilization - consider alternatives</span>
          </li>
          {statistics?.conflicts > 0 && (
            <li className="flex items-start gap-2">
              <Icon name="AlertTriangle" size={14} className="text-red-600 mt-0.5" />
              <span>Resolve {statistics?.conflicts} scheduling conflict{statistics?.conflicts !== 1 ? 's' : ''}</span>
            </li>
          )}
        </ul>
      </div>

      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Icon name="Info" size={16} />
          Schedule Summary
        </h4>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Peak Hours</span>
            <span className="font-medium text-foreground">09:00 - 12:00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Most Utilized Room</span>
            <span className="font-medium text-foreground">Lab-301</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Busiest Day</span>
            <span className="font-medium text-foreground">Monday</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPanel;