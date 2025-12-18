import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const RoomFilters = ({ filters, onFilterChange, onReset }) => {
  const roomTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'Classroom', label: 'Classroom' },
    { value: 'Lab', label: 'Lab' },
    { value: 'Seminar', label: 'Seminar' }
  ];

  const availabilityOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'Available', label: 'Available' },
    { value: 'Occupied', label: 'Occupied' },
    { value: 'Partially Booked', label: 'Partially Booked' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Room Type"
          options={roomTypeOptions}
          value={filters?.type}
          onChange={(value) => onFilterChange('type', value)}
        />

        <Input
          label="Min Capacity"
          type="number"
          placeholder="e.g., 30"
          value={filters?.minCapacity}
          onChange={(e) => onFilterChange('minCapacity', e?.target?.value)}
          min="0"
        />

        <Input
          label="Max Capacity"
          type="number"
          placeholder="e.g., 100"
          value={filters?.maxCapacity}
          onChange={(e) => onFilterChange('maxCapacity', e?.target?.value)}
          min="0"
        />

        <Select
          label="Availability"
          options={availabilityOptions}
          value={filters?.availability}
          onChange={(value) => onFilterChange('availability', value)}
        />
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          Showing {filters?.resultCount} room{filters?.resultCount !== 1 ? 's' : ''}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
};

export default RoomFilters;