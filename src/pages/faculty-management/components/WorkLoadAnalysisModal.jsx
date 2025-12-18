import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WorkloadAnalysisModal = ({ isOpen, onClose, faculty }) => {
  if (!isOpen || !faculty) return null;

  const workloadPercentage = (faculty?.currentHours / faculty?.maxHours) * 100;

  const getWorkloadStatus = () => {
    if (workloadPercentage >= 100) return { label: 'Overloaded', color: 'text-red-600', bgColor: 'bg-red-50' };
    if (workloadPercentage >= 80) return { label: 'High Load', color: 'text-orange-600', bgColor: 'bg-orange-50' };
    if (workloadPercentage >= 50) return { label: 'Moderate', color: 'text-yellow-600', bgColor: 'bg-yellow-50' };
    return { label: 'Light Load', color: 'text-green-600', bgColor: 'bg-green-50' };
  };

  const status = getWorkloadStatus();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Workload Analysis</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4 pb-4 border-b border-border">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="User" size={32} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{faculty?.name}</h3>
              <p className="text-sm text-muted-foreground">{faculty?.facultyId}</p>
              <p className="text-sm text-muted-foreground">{faculty?.designation}, {faculty?.department}</p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Current Workload</span>
              <span className={`text-sm font-semibold ${status?.color}`}>
                {faculty?.currentHours}h / {faculty?.maxHours}h ({workloadPercentage?.toFixed(0)}%)
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  workloadPercentage >= 100 ? 'bg-red-600' :
                  workloadPercentage >= 80 ? 'bg-orange-600' :
                  workloadPercentage >= 50 ? 'bg-yellow-600': 'bg-green-600'
                }`}
                style={{ width: `${Math.min(workloadPercentage, 100)}%` }}
              />
            </div>
            <div className={`mt-2 px-3 py-2 rounded-md ${status?.bgColor} ${status?.color} text-sm font-medium inline-flex items-center gap-2`}>
              <Icon name={workloadPercentage >= 100 ? 'AlertTriangle' : workloadPercentage >= 80 ? 'AlertCircle' : 'Check'} size={16} />
              {status?.label}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Icon name="BookOpen" size={16} />
              Current Subject Assignments
            </h4>
            <div className="space-y-2">
              {faculty?.subjects?.map((subject, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <span className="text-sm text-foreground">{subject}</span>
                  <span className="text-xs text-muted-foreground px-2 py-1 bg-background rounded">
                    {Math.floor(faculty?.currentHours / faculty?.subjects?.length)}h/week
                  </span>
                </div>
              ))}
              {(!faculty?.subjects || faculty?.subjects?.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">No subjects assigned</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Available Hours</p>
              <p className="text-lg font-semibold text-foreground">
                {Math.max(0, faculty?.maxHours - faculty?.currentHours)}h
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Subjects</p>
              <p className="text-lg font-semibold text-foreground">
                {faculty?.subjects?.length || 0}
              </p>
            </div>
          </div>

          {workloadPercentage >= 100 && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <Icon name="AlertTriangle" size={18} className="text-red-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-900 mb-1">Workload Warning</p>
                <p className="text-xs text-red-700">
                  This faculty member is at or exceeding their maximum workload capacity. 
                  Consider reassigning some subjects to prevent burnout.
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button onClick={onClose} className="flex-1">
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkloadAnalysisModal;