import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '../AppIcon';

const RoleBasedSidebar = ({ userRole = 'student', isCollapsed = false, onToggleCollapse }) => {
  const navigationItems = {
    admin: [
      {
        group: 'Overview',
        items: [
          { path: '/admin-dashboard', label: 'Dashboard', icon: 'LayoutDashboard' }
        ]
      },
      {
        group: 'Academic Management',
        items: [
          { path: '/subject-management', label: 'Subject Management', icon: 'BookOpen' },
          { path: '/room-management', label: 'Room Management', icon: 'Building2' },
          { path: '/faculty-management', label: 'Faculty Management', icon: 'Users' },
          { path: '/user-management', label: 'User Management', icon: 'Users' }
        ]
      },
      {
        group: 'Timetable Operations',
        items: [
          { path: '/timetable-generator', label: 'Timetable Generator', icon: 'Calendar' },
          { path: '/timetable-view', label: 'Timetable View', icon: 'CalendarDays' }
        ]
      }
    ],
    faculty: [
      {
        group: 'Overview',
        items: [
          { path: '/faculty-dashboard', label: 'Dashboard', icon: 'LayoutDashboard' }
        ]
      },
      {
        group: 'Timetable',
        items: [
          { path: '/timetable-view', label: 'Timetable View', icon: 'CalendarDays' },
          { path: '/timetable-generator', label: 'Generate Timetable', icon: 'Calendar' }
        ]
      }
    ],
    student: [
      {
        group: 'My Schedule',
        items: [
          { path: '/student-dashboard', label: 'My Timetable', icon: 'CalendarDays' }
        ]
      }
    ]
  };

  const currentNavigation = navigationItems?.[userRole] || navigationItems?.student;

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Icon name="GraduationCap" size={24} color="var(--color-primary)" />
          <span className="sidebar-logo-text">AcademicScheduler</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {currentNavigation?.map((section, sectionIndex) => (
          <div key={sectionIndex} className="sidebar-nav-group">
            <div className="sidebar-nav-group-title">{section?.group}</div>
            {section?.items?.map((item, itemIndex) => (
              <NavLink
                key={itemIndex}
                to={item?.path}
                className={({ isActive }) =>
                  `sidebar-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <Icon name={item?.icon} size={20} />
                <span className="sidebar-nav-item-text">{item?.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default RoleBasedSidebar;