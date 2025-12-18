import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import ConfigurationPanel from './components/ConfigurationPanel';
import TimetableGrid from './components/TimetableGrid';
import ConflictAlert from './components/ConflictAlert';
import GenerationProgress from './components/GenerationProgress';
import ActionBar from './components/ActionBar';
import { logoutAndRedirect } from '../../lib/logout';

const TimetableGenerator = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [configExpanded, setConfigExpanded] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('validate');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [config, setConfig] = useState({
    workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    startTime: '09:00',
    endTime: '18:00',
    lunchStart: '13:00',
    lunchEnd: '14:00',
    slotDuration: 60,
    labDuration: 2,
    batchMode: 'both',
    priority: 'balanced',
    autoResolve: true
  });

  const [timetableData, setTimetableData] = useState({
    Monday: {
      '09:00 AM - 10:00 AM': { subjectCode: 'CS101', facultyCode: 'DR', roomNumber: 'R301', batch: 'A' },
      '10:00 AM - 11:00 AM': { subjectCode: 'MA201', facultyCode: 'SK', roomNumber: 'R302', batch: null },
      '11:00 AM - 12:00 PM': { subjectCode: 'PH101', facultyCode: 'RK', roomNumber: 'L101', batch: 'B' },
      '02:00 PM - 03:00 PM': { subjectCode: 'CS102', facultyCode: 'AJ', roomNumber: 'R303', batch: null },
      '03:00 PM - 04:00 PM': { subjectCode: 'CS102', facultyCode: 'AJ', roomNumber: 'R303', batch: null }
    },
    Tuesday: {
      '09:00 AM - 10:00 AM': { subjectCode: 'MA201', facultyCode: 'SK', roomNumber: 'R302', batch: null },
      '10:00 AM - 11:00 AM': { subjectCode: 'CS101', facultyCode: 'DR', roomNumber: 'R301', batch: 'B' },
      '11:00 AM - 12:00 PM': { subjectCode: 'EE201', facultyCode: 'PM', roomNumber: 'R304', batch: null },
      '02:00 PM - 03:00 PM': { subjectCode: 'PH101', facultyCode: 'RK', roomNumber: 'L101', batch: 'A' },
      '03:00 PM - 04:00 PM': { subjectCode: 'PH101', facultyCode: 'RK', roomNumber: 'L101', batch: 'A' }
    },
    Wednesday: {
      '09:00 AM - 10:00 AM': { subjectCode: 'CS103', facultyCode: 'VN', roomNumber: 'R305', batch: null },
      '10:00 AM - 11:00 AM': { subjectCode: 'MA201', facultyCode: 'SK', roomNumber: 'R302', batch: null },
      '11:00 AM - 12:00 PM': { subjectCode: 'CS101', facultyCode: 'DR', roomNumber: 'R301', batch: 'A' },
      '02:00 PM - 03:00 PM': { subjectCode: 'EE201', facultyCode: 'PM', roomNumber: 'R304', batch: null }
    },
    Thursday: {
      '09:00 AM - 10:00 AM': { subjectCode: 'PH101', facultyCode: 'RK', roomNumber: 'L101', batch: 'B' },
      '10:00 AM - 11:00 AM': { subjectCode: 'PH101', facultyCode: 'RK', roomNumber: 'L101', batch: 'B' },
      '11:00 AM - 12:00 PM': { subjectCode: 'CS103', facultyCode: 'VN', roomNumber: 'R305', batch: null },
      '02:00 PM - 03:00 PM': { subjectCode: 'MA201', facultyCode: 'SK', roomNumber: 'R302', batch: null },
      '03:00 PM - 04:00 PM': { subjectCode: 'CS101', facultyCode: 'DR', roomNumber: 'R301', batch: 'B' }
    },
    Friday: {
      '09:00 AM - 10:00 AM': { subjectCode: 'EE201', facultyCode: 'PM', roomNumber: 'R304', batch: null },
      '10:00 AM - 11:00 AM': { subjectCode: 'CS103', facultyCode: 'VN', roomNumber: 'R305', batch: null },
      '11:00 AM - 12:00 PM': { subjectCode: 'MA201', facultyCode: 'SK', roomNumber: 'R302', batch: null },
      '02:00 PM - 03:00 PM': { subjectCode: 'CS102', facultyCode: 'AJ', roomNumber: 'R303', batch: null },
      '03:00 PM - 04:00 PM': { subjectCode: 'CS102', facultyCode: 'AJ', roomNumber: 'R303', batch: null }
    }
  });

  const [conflicts, setConflicts] = useState([
    {
      id: 1,
      type: 'faculty',
      severity: 'high',
      title: 'Faculty Double Booking',
      description: 'Dr. Rajesh Kumar (RK) is assigned to two different classes at the same time',
      day: 'Monday',
      slot: '11:00 AM - 12:00 PM',
      suggestion: 'Reassign one of the classes to a different time slot or faculty member',
      autoResolvable: true
    }
  ]);

  const handleGenerate = async (type) => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    const steps = ['validate', 'initialize', 'assign', 'resolve', 'optimize', 'finalize'];
    
    for (let i = 0; i < steps?.length; i++) {
      setCurrentStep(steps?.[i]);
      setGenerationProgress(((i + 1) / steps?.length) * 100);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    setIsGenerating(false);
    setHasUnsavedChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setHasUnsavedChanges(false);
  };

  const handleExport = () => {
    console.log('Exporting timetable...');
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the current timetable? This action cannot be undone.')) {
      setTimetableData({});
      setHasUnsavedChanges(false);
      setConflicts([]);
    }
  };

  const handleResolveConflict = (conflictId, method) => {
    setConflicts(prev => prev?.filter(c => c?.id !== conflictId));
    setHasUnsavedChanges(true);
  };

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const quickActions = [
    {
      label: 'Subject Management',
      icon: 'BookOpen',
      variant: 'outline',
      onClick: () => navigate('/subject-management')
    },
    {
      label: 'Room Management',
      icon: 'Building2',
      variant: 'outline',
      onClick: () => navigate('/room-management')
    },
    {
      label: 'View Dashboard',
      icon: 'LayoutDashboard',
      variant: 'ghost',
      onClick: () => navigate('/admin-dashboard')
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedSidebar 
        userRole="admin"
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      {mobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <NavigationHeader
          userName={localStorage.getItem('userName') || 'Admin'}
          userRole="Administrator"
          onLogout={handleLogout}
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <span className="text-2xl">📅</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Timetable Generator</h1>
                <p className="text-muted-foreground">Create and manage academic schedules with automated constraint resolution</p>
              </div>
            </div>
          </div>

          <QuickActionPanel actions={quickActions} className="mb-6" />

          <div className="space-y-6">
            <ConfigurationPanel
              config={config}
              onConfigChange={setConfig}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              isExpanded={configExpanded}
              onToggleExpand={() => setConfigExpanded(!configExpanded)}
            />

            <ActionBar
              onSave={handleSave}
              onExport={handleExport}
              onClear={handleClear}
              hasUnsavedChanges={hasUnsavedChanges}
              isSaving={isSaving}
              conflictCount={conflicts?.length}
            />

            {conflicts?.length > 0 && (
              <ConflictAlert
                conflicts={conflicts}
                onResolve={handleResolveConflict}
                onDismiss={() => setConflicts([])}
              />
            )}

            <TimetableGrid
              timetableData={timetableData}
              conflicts={conflicts}
              isEditable={true}
              onCellClick={(day, slot) => console.log('Cell clicked:', day, slot)}
              onCellEdit={(day, slot, data) => {
                setTimetableData(prev => ({
                  ...prev,
                  [day]: {
                    ...prev[day],
                    [slot]: data
                  }
                }));
                setHasUnsavedChanges(true);
              }}
            />
          </div>
        </div>
      </div>
      <GenerationProgress
        isGenerating={isGenerating}
        progress={generationProgress}
        currentStep={currentStep}
      />
    </div>
  );
};

export default TimetableGenerator;