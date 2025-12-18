import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import TimetableGrid from './components/TimeTableGrid.jsx';
import TimetableControls from './components/TimetableControls';
import SubjectInfoPanel from './components/SubjectInfoPanel';
import AcademicCalendar from './components/AcademicCalendar';
import MobileTimetableView from './components/MobileTimetableView';
import NotificationBanner from './components/NotificationBanner';
import Icon from '../../components/AppIcon';
import { logoutAndRedirect } from '../../lib/logout';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState('A');
  const [currentWeek, setCurrentWeek] = useState('current');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mockTimetableData = [
    { id: 1, day: 'Monday', slotId: 1, batch: 'A', subjectCode: 'CS301', facultyCode: 'Dr. Smith', room: 'Room 101', type: 'Theory' },
    { id: 2, day: 'Monday', slotId: 2, batch: 'A', subjectCode: 'CS302', facultyCode: 'Prof. Johnson', room: 'Room 102', type: 'Theory' },
    { id: 3, day: 'Monday', slotId: 3, batch: 'A', subjectCode: 'CS303', facultyCode: 'Dr. Williams', room: 'Lab 201', type: 'Lab' },
    { id: 4, day: 'Monday', slotId: 4, batch: 'A', subjectCode: 'CS303', facultyCode: 'Dr. Williams', room: 'Lab 201', type: 'Lab' },
    { id: 5, day: 'Monday', slotId: 6, batch: 'A', subjectCode: 'CS304', facultyCode: 'Prof. Brown', room: 'Room 103', type: 'Theory' },
    { id: 6, day: 'Tuesday', slotId: 1, batch: 'A', subjectCode: 'CS305', facultyCode: 'Dr. Davis', room: 'Room 104', type: 'Theory' },
    { id: 7, day: 'Tuesday', slotId: 2, batch: 'A', subjectCode: 'CS301', facultyCode: 'Dr. Smith', room: 'Room 101', type: 'Theory' },
    { id: 8, day: 'Tuesday', slotId: 3, batch: 'A', subjectCode: 'CS306', facultyCode: 'Prof. Miller', room: 'Lab 202', type: 'Lab' },
    { id: 9, day: 'Tuesday', slotId: 4, batch: 'A', subjectCode: 'CS306', facultyCode: 'Prof. Miller', room: 'Lab 202', type: 'Lab' },
    { id: 10, day: 'Wednesday', slotId: 1, batch: 'A', subjectCode: 'CS302', facultyCode: 'Prof. Johnson', room: 'Room 102', type: 'Theory' },
    { id: 11, day: 'Wednesday', slotId: 2, batch: 'A', subjectCode: 'CS304', facultyCode: 'Prof. Brown', room: 'Room 103', type: 'Theory' },
    { id: 12, day: 'Wednesday', slotId: 6, batch: 'A', subjectCode: 'CS305', facultyCode: 'Dr. Davis', room: 'Room 104', type: 'Theory' },
    { id: 13, day: 'Thursday', slotId: 1, batch: 'A', subjectCode: 'CS307', facultyCode: 'Dr. Wilson', room: 'Room 105', type: 'Seminar' },
    { id: 14, day: 'Thursday', slotId: 2, batch: 'A', subjectCode: 'CS301', facultyCode: 'Dr. Smith', room: 'Room 101', type: 'Theory' },
    { id: 15, day: 'Thursday', slotId: 3, batch: 'A', subjectCode: 'CS302', facultyCode: 'Prof. Johnson', room: 'Room 102', type: 'Theory' },
    { id: 16, day: 'Friday', slotId: 1, batch: 'A', subjectCode: 'CS304', facultyCode: 'Prof. Brown', room: 'Room 103', type: 'Theory' },
    { id: 17, day: 'Friday', slotId: 2, batch: 'A', subjectCode: 'CS305', facultyCode: 'Dr. Davis', room: 'Room 104', type: 'Theory' },
    { id: 18, day: 'Monday', slotId: 1, batch: 'B', subjectCode: 'CS301', facultyCode: 'Dr. Smith', room: 'Room 106', type: 'Theory' },
    { id: 19, day: 'Monday', slotId: 2, batch: 'B', subjectCode: 'CS302', facultyCode: 'Prof. Johnson', room: 'Room 107', type: 'Theory' },
    { id: 20, day: 'Tuesday', slotId: 1, batch: 'B', subjectCode: 'CS305', facultyCode: 'Dr. Davis', room: 'Room 108', type: 'Theory' }
  ];

  const mockSubjects = [
    {
      id: 1,
      code: 'CS301',
      name: 'Data Structures and Algorithms',
      type: 'Theory',
      credits: 4,
      frequency: 3,
      faculty: 'Dr. Robert Smith',
      email: 'robert.smith@university.edu',
      room: 'Room 101'
    },
    {
      id: 2,
      code: 'CS302',
      name: 'Database Management Systems',
      type: 'Theory',
      credits: 4,
      frequency: 3,
      faculty: 'Prof. Emily Johnson',
      email: 'emily.johnson@university.edu',
      room: 'Room 102'
    },
    {
      id: 3,
      code: 'CS303',
      name: 'Operating Systems Lab',
      type: 'Lab',
      credits: 2,
      frequency: 2,
      faculty: 'Dr. Michael Williams',
      email: 'michael.williams@university.edu',
      room: 'Lab 201'
    },
    {
      id: 4,
      code: 'CS304',
      name: 'Computer Networks',
      type: 'Theory',
      credits: 3,
      frequency: 3,
      faculty: 'Prof. Sarah Brown',
      email: 'sarah.brown@university.edu',
      room: 'Room 103'
    },
    {
      id: 5,
      code: 'CS305',
      name: 'Software Engineering',
      type: 'Theory',
      credits: 4,
      frequency: 3,
      faculty: 'Dr. James Davis',
      email: 'james.davis@university.edu',
      room: 'Room 104'
    },
    {
      id: 6,
      code: 'CS306',
      name: 'Web Development Lab',
      type: 'Lab',
      credits: 2,
      frequency: 2,
      faculty: 'Prof. Linda Miller',
      email: 'linda.miller@university.edu',
      room: 'Lab 202'
    },
    {
      id: 7,
      code: 'CS307',
      name: 'Research Methodology',
      type: 'Seminar',
      credits: 2,
      frequency: 1,
      faculty: 'Dr. David Wilson',
      email: 'david.wilson@university.edu',
      room: 'Room 105'
    }
  ];

  const mockAcademicEvents = [
    {
      id: 1,
      type: 'exam',
      title: 'Mid-Semester Examination',
      description: 'Mid-term exams for all subjects',
      date: 'December 20, 2025',
      time: '09:00 AM'
    },
    {
      id: 2,
      type: 'assignment',
      title: 'CS301 Assignment Submission',
      description: 'Data Structures project deadline',
      date: 'December 18, 2025',
      time: '11:59 PM'
    },
    {
      id: 3,
      type: 'holiday',
      title: 'Winter Break',
      description: 'Academic holiday period',
      date: 'December 24 - January 2, 2026',
      time: null
    },
    {
      id: 4,
      type: 'event',
      title: 'Technical Symposium',
      description: 'Annual tech fest and paper presentations',
      date: 'January 15, 2026',
      time: '10:00 AM'
    },
    {
      id: 5,
      type: 'exam',
      title: 'CS303 Lab Practical Exam',
      description: 'Operating Systems practical assessment',
      date: 'December 22, 2025',
      time: '02:00 PM'
    }
  ];

  const mockNotifications = [
    {
      id: 1,
      type: 'update',
      title: 'Timetable Updated',
      message: 'Your timetable for Thursday has been updated. CS302 class moved to Room 110.',
      timestamp: 'December 17, 2025 at 10:30 AM'
    },
    {
      id: 2,
      type: 'info',
      title: 'New Assignment Posted',
      message: 'Dr. Smith has posted a new assignment for CS301. Due date: December 18, 2025.',
      timestamp: 'December 16, 2025 at 03:15 PM'
    }
  ];

  const [notifications, setNotifications] = useState(mockNotifications);

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleBatchChange = (value) => {
    setSelectedBatch(value);
  };

  const handleWeekChange = (value) => {
    setCurrentWeek(value);
  };

  const handleDownloadExcel = () => {
    setIsDownloading('excel');
    setTimeout(() => {
      console.log('Downloading Excel file...');
      setIsDownloading(false);
    }, 2000);
  };

  const handleDownloadPDF = () => {
    setIsDownloading('pdf');
    setTimeout(() => {
      console.log('Downloading PDF file...');
      setIsDownloading(false);
    }, 2000);
  };

  const handleDismissNotification = (id) => {
    setNotifications(notifications?.filter(n => n?.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedSidebar
        userRole="student"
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
          userName={localStorage.getItem('userName') || 'Student'}
          userRole="Student"
          onLogout={handleLogout}
          onMenuToggle={handleMenuToggle}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name="CalendarDays" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Timetable</h1>
                <p className="text-sm text-muted-foreground">View and download your academic schedule</p>
              </div>
            </div>
          </div>

          {/* Notifications */}
          {notifications?.length > 0 && (
            <div className="mb-6">
              <NotificationBanner
                notifications={notifications}
                onDismiss={handleDismissNotification}
              />
            </div>
          )}

          {/* Timetable Controls */}
          <div className="mb-6">
            <TimetableControls
              selectedBatch={selectedBatch}
              onBatchChange={handleBatchChange}
              currentWeek={currentWeek}
              onWeekChange={handleWeekChange}
              onDownloadExcel={handleDownloadExcel}
              onDownloadPDF={handleDownloadPDF}
              isDownloading={isDownloading}
            />
          </div>

          {/* Timetable Display */}
          <div className="mb-6">
            {isMobileView ? (
              <MobileTimetableView
                timetableData={mockTimetableData}
                selectedBatch={selectedBatch}
              />
            ) : (
              <TimetableGrid
                timetableData={mockTimetableData}
                selectedBatch={selectedBatch}
                currentWeek={currentWeek}
              />
            )}
          </div>

          {/* Information Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SubjectInfoPanel subjects={mockSubjects} />
            <AcademicCalendar events={mockAcademicEvents} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;