import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import TimetableFilters from './components/TimetableFilters';
import TimetableViewGrid from './components/TimetableViewGrid';
import AnalysisPanel from './components/AnalysisPanel';
import ExportModal from './components/ExportModal';
import VersionHistory from './components/VersionHistory';
import ConflictDetails from './components/ConflictDetails';
import Icon from '../../components/AppIcon';
import { logoutAndRedirect } from '../../lib/logout';

const TimetableView = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(true);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showConflicts, setShowConflicts] = useState(false);

  const [filters, setFilters] = useState({
    batch: 'all',
    department: 'all',
    faculty: 'all',
    room: 'all',
    viewMode: 'weekly'
  });

  const [timetableData] = useState({
    batches: [
      { id: 'CS-A', name: 'Computer Science - Section A' },
      { id: 'CS-B', name: 'Computer Science - Section B' },
      { id: 'IT-A', name: 'Information Technology - Section A' }
    ],
    schedule: {
      'CS-A': {
        Monday: [
          { time: '09:00-10:00', subject: 'Data Structures', faculty: 'Dr. Sarah Johnson', room: 'Lab-301', type: 'Lab' },
          { time: '10:00-11:00', subject: 'Database Systems', faculty: 'Prof. Michael Chen', room: 'Room-205', type: 'Theory' },
          { time: '11:30-12:30', subject: 'Operating Systems', faculty: 'Dr. Emily Rodriguez', room: 'Room-301', type: 'Theory' }
        ],
        Tuesday: [
          { time: '09:00-10:00', subject: 'Computer Networks', faculty: 'Prof. David Kumar', room: 'Lab-302', type: 'Lab' },
          { time: '10:00-11:00', subject: 'Software Engineering', faculty: 'Dr. Sarah Johnson', room: 'Room-210', type: 'Theory' }
        ],
        Wednesday: [
          { time: '09:00-10:00', subject: 'Machine Learning', faculty: 'Dr. Lisa Anderson', room: 'Room-305', type: 'Seminar' },
          { time: '11:30-12:30', subject: 'Web Development', faculty: 'Dr. Emily Rodriguez', room: 'Lab-303', type: 'Lab' }
        ],
        Thursday: [
          { time: '09:00-10:00', subject: 'Database Systems', faculty: 'Prof. Michael Chen', room: 'Lab-301', type: 'Lab' },
          { time: '10:00-11:00', subject: 'Data Structures', faculty: 'Dr. Sarah Johnson', room: 'Room-205', type: 'Theory' }
        ],
        Friday: [
          { time: '09:00-10:00', subject: 'Operating Systems', faculty: 'Dr. Emily Rodriguez', room: 'Room-301', type: 'Theory' },
          { time: '10:00-11:00', subject: 'Final Year Project', faculty: 'Prof. Michael Chen', room: 'Project Lab', type: 'Project' }
        ]
      }
    },
    conflicts: [
      {
        id: 1,
        type: 'Faculty Overlap',
        severity: 'high',
        description: 'Dr. Sarah Johnson scheduled in two locations simultaneously',
        time: 'Monday 09:00-10:00',
        affected: ['CS-A', 'CS-B']
      },
      {
        id: 2,
        type: 'Room Conflict',
        severity: 'medium',
        description: 'Lab-301 double-booked',
        time: 'Thursday 09:00-10:00',
        affected: ['CS-A', 'IT-A']
      }
    ],
    statistics: {
      totalClasses: 156,
      facultyUtilization: 87,
      roomUtilization: 78,
      conflicts: 2,
      weeklyHours: 420
    }
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleExport = (format) => {
    alert(`Exporting timetable as ${format}...`);
    setIsExportModalOpen(false);
  };

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const quickActions = [
    {
      label: 'Export Timetable',
      icon: 'Download',
      variant: 'default',
      onClick: () => setIsExportModalOpen(true)
    },
    {
      label: 'View Analysis',
      icon: 'BarChart2',
      variant: 'outline',
      onClick: () => setShowAnalysis(!showAnalysis)
    },
    {
      label: 'Version History',
      icon: 'Clock',
      variant: 'outline',
      onClick: () => setShowVersionHistory(!showVersionHistory)
    },
    {
      label: showConflicts ? 'Hide Conflicts' : 'Show Conflicts',
      icon: 'AlertTriangle',
      variant: timetableData?.conflicts?.length > 0 ? 'destructive' : 'outline',
      onClick: () => setShowConflicts(!showConflicts)
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedSidebar
        userRole="admin"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      {isMobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <NavigationHeader
          userName={localStorage.getItem('userName') || 'User'}
          userRole="Administrator"
          onLogout={handleLogout}
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Timetable View</h1>
                <p className="text-muted-foreground">
                  Comprehensive schedule visualization with analysis and export capabilities
                </p>
              </div>
              {timetableData?.conflicts?.length > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                  <Icon name="AlertTriangle" size={20} className="text-red-600" />
                  <div>
                    <p className="text-sm font-semibold text-red-900">
                      {timetableData?.conflicts?.length} Conflict{timetableData?.conflicts?.length !== 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-red-700">Requires attention</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <QuickActionPanel actions={quickActions} className="mb-6" />

          <TimetableFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            batches={timetableData?.batches}
          />

          {showConflicts && timetableData?.conflicts?.length > 0 && (
            <ConflictDetails conflicts={timetableData?.conflicts} />
          )}

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
            <div className={showAnalysis ? 'xl:col-span-3' : 'xl:col-span-4'}>
              <TimetableViewGrid
                schedule={timetableData?.schedule}
                selectedBatch={filters?.batch}
                batches={timetableData?.batches}
                viewMode={filters?.viewMode}
              />
            </div>

            {showAnalysis && (
              <div className="xl:col-span-1">
                <AnalysisPanel statistics={timetableData?.statistics} />
              </div>
            )}
          </div>

          {showVersionHistory && (
            <VersionHistory />
          )}
        </div>
      </div>

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
      />
    </div>
  );
};

export default TimetableView;