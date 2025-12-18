import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ customBreadcrumbs = null }) => {
  const location = useLocation();

  const routeLabels = {
    '/admin-dashboard': 'Dashboard',
    '/subject-management': 'Subject Management',
    '/room-management': 'Room Management',
    '/timetable-generator': 'Timetable Generator',
    '/student-dashboard': 'My Timetable'
  };

  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const pathSegments = location?.pathname?.split('/')?.filter(segment => segment);
    const breadcrumbs = [{ path: '/', label: 'Home' }];

    let currentPath = '';
    pathSegments?.forEach((segment) => {
      currentPath += `/${segment}`;
      const label = routeLabels?.[currentPath] || segment?.replace(/-/g, ' ')?.replace(/\b\w/g, l => l?.toUpperCase());
      breadcrumbs?.push({ path: currentPath, label });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {breadcrumbs?.map((crumb, index) => (
        <div key={index} className="breadcrumb-item">
          {index > 0 && (
            <Icon 
              name="ChevronRight" 
              size={16} 
              className="breadcrumb-separator" 
            />
          )}
          {index === breadcrumbs?.length - 1 ? (
            <span className="breadcrumb-current">{crumb?.label}</span>
          ) : (
            <Link to={crumb?.path} className="breadcrumb-link">
              {crumb?.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};

export default BreadcrumbTrail;