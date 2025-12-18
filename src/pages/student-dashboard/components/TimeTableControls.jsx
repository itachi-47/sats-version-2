import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const TimetableControls = ({
  selectedBatch,
  onBatchChange,
  currentWeek,
  onWeekChange,
  onDownloadExcel,
  onDownloadPDF,
  isDownloading
}) => {
  const batchOptions = [
    { value: 'A', label: 'Batch A' },
    { value: 'B', label: 'Batch B' }
  ];

  const weekOptions = [
    { value: 'current', label: 'Current Week' },
    { value: 'next', label: 'Next Week' },
    { value: 'full', label: 'Full Semester' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-soft">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Section - Filters */}
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="w-full sm:w-48">
            <Select
              label="Select Batch"
              options={batchOptions}
              value={selectedBatch}
              onChange={onBatchChange}
            />
          </div>
          <div className="w-full sm:w-56">
            <Select
              label="View Period"
              options={weekOptions}
              value={currentWeek}
              onChange={onWeekChange}
            />
          </div>
        </div>

        {/* Right Section - Download Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onDownloadExcel}
            disabled={isDownloading}
            loading={isDownloading === 'excel'}
            iconName="FileSpreadsheet"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Download Excel
          </Button>
          <Button
            variant="default"
            onClick={onDownloadPDF}
            disabled={isDownloading}
            loading={isDownloading === 'pdf'}
            iconName="FileText"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Download PDF
          </Button>
        </div>
      </div>

      {/* Current Week Indicator */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Calendar" size={16} />
          <span>
            Showing schedule for: <span className="font-medium text-foreground">December 16 - December 20, 2025</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default TimetableControls;