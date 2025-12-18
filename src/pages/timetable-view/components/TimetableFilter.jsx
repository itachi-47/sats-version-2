import React from 'react';
import Select from '../../../components/ui/Select';


const TimetableFilters = ({ filters, onFilterChange, batches }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Select
          value={filters?.batch}
          onValueChange={(value) => onFilterChange('batch', value)}
        >
          <option value="all">All Batches</option>
          {batches?.map(batch => (
            <option key={batch?.id} value={batch?.id}>{batch?.name}</option>
          ))}
        </Select>

        <Select
          value={filters?.department}
          onValueChange={(value) => onFilterChange('department', value)}
        >
          <option value="all">All Departments</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Electronics">Electronics</option>
        </Select>

        <Select
          value={filters?.faculty}
          onValueChange={(value) => onFilterChange('faculty', value)}
        >
          <option value="all">All Faculty</option>
          <option value="Dr. Sarah Johnson">Dr. Sarah Johnson</option>
          <option value="Prof. Michael Chen">Prof. Michael Chen</option>
          <option value="Dr. Emily Rodriguez">Dr. Emily Rodriguez</option>
        </Select>

        <Select
          value={filters?.room}
          onValueChange={(value) => onFilterChange('room', value)}
        >
          <option value="all">All Rooms</option>
          <option value="Lab-301">Lab-301</option>
          <option value="Lab-302">Lab-302</option>
          <option value="Room-205">Room-205</option>
          <option value="Room-301">Room-301</option>
        </Select>

        <Select
          value={filters?.viewMode}
          onValueChange={(value) => onFilterChange('viewMode', value)}
        >
          <option value="weekly">Weekly View</option>
          <option value="daily">Daily View</option>
          <option value="faculty">Faculty View</option>
          <option value="room">Room View</option>
        </Select>
      </div>
    </div>
  );
};

export default TimetableFilters;