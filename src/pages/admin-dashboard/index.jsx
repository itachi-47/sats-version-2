import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import { logoutAndRedirect } from '../../lib/logout';
import MetricCard from './components/MetricCard';
import ActivityFeed from './components/ActivityFeed';
import ConflictAlert from './components/ConflictAlert';
import SystemStatus from './components/SystemStatus';
import ShortcutCard from './components/ShortcutCard';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setShowMobileMenu(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const handleMenuToggle = () => {
    if (window.innerWidth < 1024) {
      setShowMobileMenu(!showMobileMenu);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const metrics = [
    {
      title: "Total Subjects",
      value: "48",
      icon: "BookOpen",
      trend: "up",
      trendValue: "+12%",
      color: "var(--color-primary)"
    },
    {
      title: "Faculty Members",
      value: "32",
      icon: "Users",
      trend: "up",
      trendValue: "+5%",
      color: "var(--color-accent)"
    },
    {
      title: "Available Rooms",
      value: "24",
      icon: "Building2",
      trend: "up",
      trendValue: "+8%",
      color: "var(--color-success)"
    },
    {
      title: "Timetable Status",
      value: "Active",
      icon: "Calendar",
      color: "var(--color-warning)"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "generation",
      title: "Timetable Generated Successfully",
      description: "Fall 2025 semester timetable created for BSC Computer Science",
      timestamp: new Date(Date.now() - 1800000)
    },
    {
      id: 2,
      type: "conflict",
      title: "Scheduling Conflict Detected",
      description: "Faculty overlap found for Dr. Smith on Monday 10:00 AM",
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 3,
      type: "update",
      title: "Subject Database Updated",
      description: "Added 5 new subjects for Data Science program",
      timestamp: new Date(Date.now() - 7200000)
    },
    {
      id: 4,
      type: "import",
      title: "Excel Import Completed",
      description: "Successfully imported 15 faculty records",
      timestamp: new Date(Date.now() - 10800000)
    },
    {
      id: 5,
      type: "export",
      title: "Timetable Exported",
      description: "PDF timetable downloaded by 45 students",
      timestamp: new Date(Date.now() - 14400000)
    }
  ];

  const conflicts = [
    {
      id: 1,
      type: "Faculty Overlap",
      description: "Dr. Sarah Johnson scheduled for two classes simultaneously on Tuesday 2:00 PM"
    },
    {
      id: 2,
      type: "Room Double Booking",
      description: "Room 301 assigned to both Theory and Lab sessions on Wednesday 11:00 AM"
    },
    {
      id: 3,
      type: "Frequency Mismatch",
      description: "Database Management scheduled 2 times instead of required 3 times per week"
    }
  ];

  const systemStatus = {
    overall: "excellent",
    lastUpdated: "12/17/2025 1:20 PM",
    components: [
      {
        name: "Timetable Engine",
        description: "Algorithm processing and generation",
        health: "excellent",
        status: "Operational"
      },
      {
        name: "Database Connection",
        description: "Subject, faculty, and room data",
        health: "excellent",
        status: "Connected"
      },
      {
        name: "Conflict Detection",
        description: "Real-time validation system",
        health: "warning",
        status: "3 Issues"
      },
      {
        name: "Export Services",
        description: "PDF and Excel generation",
        health: "good",
        status: "Available"
      }
    ]
  };

  const quickActions = [
    {
      label: "Add Subject",
      icon: "Plus",
      variant: "default",
      onClick: () => navigate('/subject-management')
    },
    {
      label: "Generate Timetable",
      icon: "Calendar",
      variant: "default",
      onClick: () => navigate('/timetable-generator')
    },
    {
      label: "Import Data",
      icon: "Upload",
      variant: "outline",
      onClick: () => console.log('Import data')
    },
    {
      label: "View Reports",
      icon: "FileText",
      variant: "outline",
      onClick: () => console.log('View reports')
    }
  ];

  const shortcuts = [
    {
      title: "Excel Import",
      description: "Bulk import subjects, faculty, and rooms",
      icon: "FileSpreadsheet",
      onClick: () => console.log('Excel import')
    },
    {
      title: "Conflict Resolution",
      description: "Review and resolve scheduling conflicts",
      icon: "Wrench",
      badge: "3",
      onClick: () => console.log('Resolve conflicts')
    },
    {
      title: "Faculty Workload",
      description: "View teaching hours and distribution",
      icon: "BarChart3",
      onClick: () => console.log('Faculty workload')
    },
    {
      title: "Room Utilization",
      description: "Analyze classroom usage patterns",
      icon: "PieChart",
      onClick: () => console.log('Room utilization')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedSidebar 
        userRole="admin"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleMenuToggle}
      />
      {showMobileMenu && (
        <div 
          className="mobile-overlay"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
      <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <NavigationHeader
          userName={localStorage.getItem('userName') || 'Admin'}
          userRole="Administrator"
          onLogout={handleLogout}
          onMenuToggle={handleMenuToggle}
          showMobileMenu={true}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Comprehensive overview of timetable management and academic scheduling
            </p>
          </div>

          <ConflictAlert 
            conflicts={conflicts}
            onResolve={() => console.log('Resolve conflicts')}
          />

          <QuickActionPanel actions={quickActions} className="mb-8" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics?.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <ActivityFeed activities={recentActivities} />
            </div>
            <div>
              <SystemStatus status={systemStatus} />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">Administrative Shortcuts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {shortcuts?.map((shortcut, index) => (
                <ShortcutCard key={index} {...shortcut} />
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
            <div className="flex items-start gap-4">
              <div 
                className="flex items-center justify-center w-12 h-12 rounded-lg flex-shrink-0"
                style={{ backgroundColor: 'var(--color-accent)15' }}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="var(--color-accent)">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Getting Started</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Welcome to AcademicScheduler! Start by managing your subjects, faculty, and rooms, then generate your first timetable.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate('/subject-management')}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Manage Subjects →
                  </button>
                  <button
                    onClick={() => navigate('/room-management')}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Configure Rooms →
                  </button>
                  <button
                    onClick={() => navigate('/timetable-generator')}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Generate Timetable →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;