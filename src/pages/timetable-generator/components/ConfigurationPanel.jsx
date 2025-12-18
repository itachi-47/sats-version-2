import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ConfigurationPanel = ({ 
  config, 
  onConfigChange, 
  onGenerate, 
  isGenerating,
  isExpanded,
  onToggleExpand 
}) => {
  const workingDaysOptions = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' }
  ];

  const batchOptions = [
    { value: 'both', label: 'Both Batches (A & B)' },
    { value: 'a', label: 'Batch A Only' },
    { value: 'b', label: 'Batch B Only' }
  ];

  const priorityOptions = [
    { value: 'faculty', label: 'Faculty Availability First' },
    { value: 'room', label: 'Room Availability First' },
    { value: 'balanced', label: 'Balanced Priority' }
  ];

  return (
    <div className={`bg-card border border-border rounded-lg shadow-sm transition-all duration-300 ${isExpanded ? 'h-auto' : 'h-16 overflow-hidden'}`}>
      <div className="flex items-center justify-between p-4 border-b border-border lg:border-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Icon name="Settings" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Configuration Settings</h2>
            <p className="text-sm text-muted-foreground">Set scheduling parameters and constraints</p>
          </div>
        </div>
        <button
          onClick={onToggleExpand}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-muted transition-colors"
          aria-label={isExpanded ? 'Collapse panel' : 'Expand panel'}
        >
          <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={20} />
        </button>
      </div>
      <div className="p-6 space-y-6">
        {/* Working Days Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Icon name="Calendar" size={16} />
            Working Days
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {workingDaysOptions?.map((day) => (
              <Checkbox
                key={day?.value}
                label={day?.label}
                checked={config?.workingDays?.includes(day?.value)}
                onChange={(e) => {
                  const newDays = e?.target?.checked
                    ? [...(config?.workingDays || []), day?.value]
                    : config?.workingDays?.filter(d => d !== day?.value);
                  onConfigChange({ ...config, workingDays: newDays });
                }}
              />
            ))}
          </div>
        </div>

        {/* Time Slot Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Start Time"
            type="time"
            value={config?.startTime || '09:00'}
            onChange={(e) => onConfigChange({ ...config, startTime: e?.target?.value })}
            required
          />
          <Input
            label="End Time"
            type="time"
            value={config?.endTime || '18:00'}
            onChange={(e) => onConfigChange({ ...config, endTime: e?.target?.value })}
            required
          />
        </div>

        {/* Lunch Break Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Lunch Break Start"
            type="time"
            value={config?.lunchStart || '13:00'}
            onChange={(e) => onConfigChange({ ...config, lunchStart: e?.target?.value })}
            required
          />
          <Input
            label="Lunch Break End"
            type="time"
            value={config?.lunchEnd || '14:00'}
            onChange={(e) => onConfigChange({ ...config, lunchEnd: e?.target?.value })}
            required
          />
          <Input
            label="Slot Duration (minutes)"
            type="number"
            value={config?.slotDuration || 60}
            onChange={(e) => onConfigChange({ ...config, slotDuration: parseInt(e?.target?.value) })}
            min={30}
            max={120}
            required
          />
        </div>

        {/* Lab Duration */}
        <Input
          label="Lab Duration (continuous slots)"
          type="number"
          description="Number of continuous slots for lab subjects"
          value={config?.labDuration || 2}
          onChange={(e) => onConfigChange({ ...config, labDuration: parseInt(e?.target?.value) })}
          min={1}
          max={4}
          required
        />

        {/* Algorithm Controls */}
        <div className="space-y-4 pt-4 border-t border-border">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Icon name="Cpu" size={16} />
            Algorithm Settings
          </h3>
          
          <Select
            label="Batch Configuration"
            options={batchOptions}
            value={config?.batchMode || 'both'}
            onChange={(value) => onConfigChange({ ...config, batchMode: value })}
            required
          />

          <Select
            label="Constraint Priority"
            options={priorityOptions}
            value={config?.priority || 'balanced'}
            onChange={(value) => onConfigChange({ ...config, priority: value })}
            required
          />

          <Checkbox
            label="Enable automatic conflict resolution"
            description="Algorithm will attempt to resolve conflicts automatically"
            checked={config?.autoResolve || false}
            onChange={(e) => onConfigChange({ ...config, autoResolve: e?.target?.checked })}
          />
        </div>

        {/* Generation Controls */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={() => onGenerate('new')}
            loading={isGenerating}
            disabled={isGenerating}
            iconName="Sparkles"
            iconPosition="left"
            fullWidth
          >
            Generate New Timetable
          </Button>
          <Button
            variant="outline"
            onClick={() => onGenerate('regenerate')}
            loading={isGenerating}
            disabled={isGenerating}
            iconName="RefreshCw"
            iconPosition="left"
            fullWidth
          >
            Regenerate
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationPanel;