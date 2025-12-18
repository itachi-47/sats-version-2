import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import { logoutAndRedirect } from '../../lib/logout';

const SubjectManagement = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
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
      label: 'Add Subject',
      icon: 'Plus',
      variant: 'default',
      onClick: () => console.log('Add subject')
    },
    {
      label: 'Room Management',
      icon: 'Building2',
      variant: 'outline',
      onClick: () => navigate('/room-management')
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
        userRole="admin"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => {
          if (window.innerWidth < 1024) {
            setMobileMenuOpen(!mobileMenuOpen);
          } else {
            setIsSidebarCollapsed(!isSidebarCollapsed);
          }
        }}
      />

      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />
      )}

      <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <NavigationHeader
          userName={localStorage.getItem('userName') || 'Admin'}
          userRole="Administrator"
          onLogout={handleLogout}
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Subject Management</h1>
            <p className="text-muted-foreground">
              Manage subjects used by the timetable generator (this page is currently a stub).
            </p>
          </div>

          <QuickActionPanel actions={quickActions} className="mb-6" />

          <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
            <div className="text-sm text-muted-foreground">
              Subject CRUD UI hasn't been implemented yet. Next step is wiring this page to your backend/DB
              (e.g., Supabase).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectManagement;
