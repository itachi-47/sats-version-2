import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const FacultyTableHeader = ({ sortConfig, onSort, allSelected, onSelectAll }) => {
  const SortButton = ({ columnKey, children }) => (
    <button
      onClick={() => onSort(columnKey)}
      className="flex items-center gap-1 hover:text-primary transition-colors"
    >
      {children}
      <Icon
        name={sortConfig?.key === columnKey && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'}
        size={16}
        className={sortConfig?.key === columnKey ? 'text-primary' : 'text-muted-foreground'}
      />
    </button>
  );

  return (
    <thead className="bg-muted/50 border-b border-border">
      <tr>
        <th className="px-4 py-3 text-left">
          <Checkbox
            checked={allSelected}
            onCheckedChange={onSelectAll}
          />
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          <SortButton columnKey="facultyId">Faculty ID</SortButton>
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          <SortButton columnKey="name">Name</SortButton>
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          <SortButton columnKey="department">Department</SortButton>
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          <SortButton columnKey="designation">Designation</SortButton>
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          Contact
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          Subject Assignments
        </th>
        <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
          <SortButton columnKey="currentHours">Workload</SortButton>
        </th>
        <th className="px-4 py-3 text-right text-sm font-semibold text-foreground">
          Actions
        </th>
      </tr>
    </thead>
  );
};

export default FacultyTableHeader;