import React from 'react';
import Icon from '../../../components/AppIcon';

const RoleIndicator = () => {
  const roles = [
    {
      icon: 'Shield',
      title: 'Administrator Access',
      description: 'Manage subjects, faculty, rooms, and generate timetables',
      color: 'var(--color-primary)'
    },
    {
      icon: 'GraduationCap',
      title: 'Student Access',
      description: 'View and download your academic schedule',
      color: 'var(--color-accent)'
    }
  ];

  return (
    <div className="mt-8 pt-8 border-t border-[var(--color-border)]">
      <h3 className="text-sm font-semibold text-[var(--color-foreground)] mb-4 text-center">
        Role-Based Access
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {roles?.map((role, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-4 rounded-lg bg-[var(--color-muted)] hover:bg-[var(--color-muted)]/80 transition-colors duration-200"
          >
            <div
              className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
              style={{ backgroundColor: `${role?.color}15` }}
            >
              <Icon name={role?.icon} size={20} color={role?.color} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-[var(--color-foreground)] mb-1">
                {role?.title}
              </h4>
              <p className="text-xs text-[var(--color-muted-foreground)] leading-relaxed">
                {role?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleIndicator;