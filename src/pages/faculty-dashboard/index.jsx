import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import { logoutAndRedirect } from '../../lib/logout';

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const quickActions = [
    {
      label: 'View Timetable',
      icon: 'CalendarDays',
      variant: 'default',
      onClick: () => navigate('/timetable-view')
    },
    {
      label: 'Generate Timetable',
      icon: 'Calendar',
      variant: 'outline',
      onClick: () => navigate('/timetable-generator')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedSidebar
        userRole="faculty"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => {
          if (window.innerWidth < 1024) {
            setIsMobileMenuOpen(!isMobileMenuOpen);
          } else {
            setIsSidebarCollapsed(!isSidebarCollapsed);
          }
        }}
      />

      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <NavigationHeader
          userName={localStorage.getItem('userName') || 'Faculty'}
          userRole="Faculty"
          onLogout={handleLogout}
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Faculty Dashboard</h1>
            <p className="text-muted-foreground">Quick access to timetable viewing and generation.</p>
          </div>

          <QuickActionPanel actions={quickActions} className="mb-6" />

          <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
            <div className="text-sm text-muted-foreground">
              This is a starter faculty dashboard. Next step: show today’s schedule, assigned subjects, and workload.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
