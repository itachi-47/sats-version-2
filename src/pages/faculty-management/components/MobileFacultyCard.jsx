import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const MobileFacultyCard = ({ faculty, onEdit, onDelete, onViewWorkload, isSelected, onSelect }) => {
  const getWorkloadColor = () => {
    const percentage = (faculty?.currentHours / faculty?.maxHours) * 100;
    if (percentage >= 100) return 'text-red-600 bg-red-50';
    if (percentage >= 80) return 'text-orange-600 bg-orange-50';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getWorkloadIcon = () => {
    const percentage = (faculty?.currentHours / faculty?.maxHours) * 100;
    if (percentage >= 100) return 'AlertTriangle';
    if (percentage >= 80) return 'AlertCircle';
    return 'Check';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-3 shadow-sm">
      <div className="flex items-start gap-3 mb-3">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelect(faculty?.id, checked)}
        />
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-foreground">{faculty?.name}</h3>
              <p className="text-sm text-muted-foreground">{faculty?.facultyId}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${
              faculty?.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
            }`}>
              {faculty?.status}
            </span>
          </div>

          <div className="space-y-2 mb-3">
            <div className="flex items-center gap-2 text-sm">
              <Icon name="Briefcase" size={14} className="text-muted-foreground" />
              <span className="text-foreground">{faculty?.designation}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Icon name="Building2" size={14} className="text-muted-foreground" />
              <span className="text-foreground">{faculty?.department}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Icon name="Mail" size={14} className="text-muted-foreground" />
              <span className="text-foreground text-xs">{faculty?.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Icon name="Phone" size={14} className="text-muted-foreground" />
              <span className="text-foreground text-xs">{faculty?.phone}</span>
            </div>
          </div>

          <div className="mb-3">
            <p className="text-xs text-muted-foreground mb-1">Subject Assignments</p>
            <div className="flex flex-wrap gap-1">
              {faculty?.subjects?.slice(0, 2)?.map((subject, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                >
                  {subject}
                </span>
              ))}
              {faculty?.subjects?.length > 2 && (
                <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                  +{faculty?.subjects?.length - 2}
                </span>
              )}
            </div>
          </div>

          <div className="mb-3">
            <p className="text-xs text-muted-foreground mb-1">Workload Status</p>
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1 px-2 py-1 rounded-md ${getWorkloadColor()}`}>
                <Icon name={getWorkloadIcon()} size={14} />
                <span className="text-xs font-medium">
                  {faculty?.currentHours}/{faculty?.maxHours}h
                </span>
              </div>
              <button
                onClick={() => onViewWorkload(faculty)}
                className="p-1 hover:bg-accent rounded transition-colors"
              >
                <Icon name="BarChart2" size={16} className="text-muted-foreground" />
              </button>
            </div>
          </div>

          <div className="flex gap-2 pt-3 border-t border-border">
            <button
              onClick={() => onEdit(faculty)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors"
            >
              <Icon name="Edit2" size={14} />
              Edit
            </button>
            <button
              onClick={() => onDelete(faculty)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-destructive/10 text-destructive rounded-md hover:bg-destructive/20 transition-colors"
            >
              <Icon name="Trash2" size={14} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileFacultyCard;