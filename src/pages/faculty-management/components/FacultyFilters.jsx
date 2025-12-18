import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FacultyFilters = ({ filters, onFilterChange, onReset }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <Input
            type="text"
            placeholder="Search by name, ID, or email..."
            value={filters?.search}
            onChange={(e) => onFilterChange('search', e?.target?.value)}
            leftIcon={<Icon name="Search" size={18} />}
          />
        </div>

        <Select
          value={filters?.department}
          onValueChange={(value) => onFilterChange('department', value)}
        >
          <option value="all">All Departments</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Electronics">Electronics</option>
          <option value="Mechanical">Mechanical</option>
        </Select>

        <Select
          value={filters?.designation}
          onValueChange={(value) => onFilterChange('designation', value)}
        >
          <option value="all">All Designations</option>
          <option value="Professor">Professor</option>
          <option value="Associate Professor">Associate Professor</option>
          <option value="Assistant Professor">Assistant Professor</option>
          <option value="Lecturer">Lecturer</option>
        </Select>

        <Select
          value={filters?.workload}
          onValueChange={(value) => onFilterChange('workload', value)}
        >
          <option value="all">All Workloads</option>
          <option value="low">Low (&lt;50%)</option>
          <option value="moderate">Moderate (50-79%)</option>
          <option value="high">High (80-99%)</option>
          <option value="overloaded">Overloaded (100%+)</option>
        </Select>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <Select
          value={filters?.status}
          onValueChange={(value) => onFilterChange('status', value)}
          className="w-48"
        >
          <option value="all">All Status</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Inactive">Inactive</option>
        </Select>

        <Button
          variant="outline"
          onClick={onReset}
          leftIcon={<Icon name="RotateCcw" size={16} />}
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
};

export default FacultyFilters;