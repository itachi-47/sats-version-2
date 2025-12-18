import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const FacultyTableRow = ({ faculty, onEdit, onDelete, onViewWorkload, isSelected, onSelect }) => {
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
    <tr className="border-b border-border hover:bg-muted/30 transition-colors">
      <td className="px-4 py-3">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelect(faculty?.id, checked)}
        />
      </td>
      <td className="px-4 py-3">
        <span className="text-sm font-medium text-foreground">{faculty?.facultyId}</span>
      </td>
      <td className="px-4 py-3">
        <div>
          <div className="text-sm font-medium text-foreground">{faculty?.name}</div>
          <div className="text-xs text-muted-foreground">{faculty?.status}</div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-foreground">{faculty?.department}</span>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-foreground">{faculty?.designation}</span>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm">
          <div className="flex items-center gap-1 text-foreground mb-1">
            <Icon name="Mail" size={14} className="text-muted-foreground" />
            <span className="text-xs">{faculty?.email}</span>
          </div>
          <div className="flex items-center gap-1 text-foreground">
            <Icon name="Phone" size={14} className="text-muted-foreground" />
            <span className="text-xs">{faculty?.phone}</span>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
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
      </td>
      <td className="px-4 py-3">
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
            title="View Workload Details"
          >
            <Icon name="BarChart2" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onEdit(faculty)}
            className="p-1.5 hover:bg-primary/10 text-primary rounded transition-colors"
            title="Edit Faculty"
          >
            <Icon name="Edit2" size={16} />
          </button>
          <button
            onClick={() => onDelete(faculty)}
            className="p-1.5 hover:bg-destructive/10 text-destructive rounded transition-colors"
            title="Delete Faculty"
          >
            <Icon name="Trash2" size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default FacultyTableRow;