import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import RoomTable from './components/RoomTable';
import RoomCard from './components/RoomCard';
import RoomFilters from './components/RoomFilters';
import RoomUtilizationPanel from './components/RoomUtilizationPanel';
import AddRoomModal from './components/AddRoomModal';
import BookingsModal from './components/BookingsModal';
import HistoryModal from './components/HistoryModal';
import ImportModal from './components/ImportModal';
import Icon from '../../components/AppIcon';
import { logoutAndRedirect } from '../../lib/logout';

const RoomManagement = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState('table');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBookingsModalOpen, setIsBookingsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [editRoom, setEditRoom] = useState(null);

  const [filters, setFilters] = useState({
    type: 'all',
    minCapacity: '',
    maxCapacity: '',
    availability: 'all',
    resultCount: 0
  });

  const [rooms, setRooms] = useState([
    {
      id: 1,
      roomNumber: "A-101",
      capacity: 60,
      type: "Classroom",
      equipment: ["Projector", "Whiteboard", "Air Conditioning"],
      currentBookings: 5,
      availability: "Partially Booked"
    },
    {
      id: 2,
      roomNumber: "B-205",
      capacity: 40,
      type: "Lab",
      equipment: ["Computers", "Projector", "Lab Equipment", "Air Conditioning"],
      currentBookings: 8,
      availability: "Occupied"
    },
    {
      id: 3,
      roomNumber: "C-301",
      capacity: 80,
      type: "Seminar",
      equipment: ["Projector", "Audio System", "Video Conferencing", "Smart Board"],
      currentBookings: 0,
      availability: "Available"
    },
    {
      id: 4,
      roomNumber: "A-102",
      capacity: 50,
      type: "Classroom",
      equipment: ["Projector", "Whiteboard"],
      currentBookings: 3,
      availability: "Partially Booked"
    },
    {
      id: 5,
      roomNumber: "B-206",
      capacity: 35,
      type: "Lab",
      equipment: ["Computers", "Projector", "Lab Equipment"],
      currentBookings: 7,
      availability: "Occupied"
    },
    {
      id: 6,
      roomNumber: "A-103",
      capacity: 70,
      type: "Classroom",
      equipment: ["Projector", "Smart Board", "Air Conditioning"],
      currentBookings: 0,
      availability: "Available"
    },
    {
      id: 7,
      roomNumber: "C-302",
      capacity: 100,
      type: "Seminar",
      equipment: ["Projector", "Audio System", "Video Conferencing"],
      currentBookings: 2,
      availability: "Partially Booked"
    },
    {
      id: 8,
      roomNumber: "B-207",
      capacity: 30,
      type: "Lab",
      equipment: ["Computers", "Lab Equipment"],
      currentBookings: 6,
      availability: "Occupied"
    }
  ]);

  const mockBookings = [
    {
      timeSlot: "09:00 AM - 10:00 AM",
      subject: "Data Structures",
      subjectCode: "CS201",
      faculty: "Dr. Smith",
      batch: "A"
    },
    {
      timeSlot: "10:00 AM - 11:00 AM",
      subject: "Algorithms",
      subjectCode: "CS202",
      faculty: "Prof. Johnson",
      batch: "B"
    },
    {
      timeSlot: "11:00 AM - 12:00 PM",
      subject: "Database Systems",
      subjectCode: "CS301",
      faculty: "Dr. Williams",
      batch: "A"
    },
    {
      timeSlot: "02:00 PM - 03:00 PM",
      subject: "Operating Systems",
      subjectCode: "CS302",
      faculty: "Prof. Brown",
      batch: "B"
    },
    {
      timeSlot: "03:00 PM - 04:00 PM",
      subject: "Computer Networks",
      subjectCode: "CS401",
      faculty: "Dr. Davis",
      batch: "A"
    }
  ];

  const mockHistory = [
    {
      action: "Created",
      description: "Room was added to the system",
      details: "Initial setup with capacity of 60 students",
      timestamp: "Dec 10, 2025 09:30 AM",
      user: "Admin User"
    },
    {
      action: "Booking Added",
      description: "New class scheduled",
      details: "Data Structures - CS201 assigned for Monday 09:00 AM",
      timestamp: "Dec 12, 2025 02:15 PM",
      user: "Admin User"
    },
    {
      action: "Updated",
      description: "Equipment list updated",
      details: "Added Smart Board to equipment list",
      timestamp: "Dec 14, 2025 11:20 AM",
      user: "Admin User"
    },
    {
      action: "Booking Removed",
      description: "Class rescheduled",
      details: "Algorithms - CS202 moved to different room",
      timestamp: "Dec 15, 2025 03:45 PM",
      user: "Admin User"
    },
    {
      action: "Capacity Changed",
      description: "Room capacity modified",
      details: "Capacity increased from 50 to 60 students",
      timestamp: "Dec 16, 2025 10:00 AM",
      user: "Admin User"
    }
  ];

  const utilizationData = {
    totalRooms: rooms?.length,
    availableRooms: rooms?.filter(r => r?.availability === 'Available')?.length,
    avgUtilization: 68,
    peakHours: "10:00 AM - 12:00 PM, 02:00 PM - 04:00 PM",
    byType: [
      {
        name: "Classrooms",
        percentage: 65,
        occupied: 2,
        total: 3
      },
      {
        name: "Labs",
        percentage: 85,
        occupied: 3,
        total: 3
      },
      {
        name: "Seminar Halls",
        percentage: 45,
        occupied: 1,
        total: 2
      }
    ]
  };

  const filteredRooms = rooms?.filter(room => {
    if (filters?.type !== 'all' && room?.type !== filters?.type) return false;
    if (filters?.minCapacity && room?.capacity < parseInt(filters?.minCapacity)) return false;
    if (filters?.maxCapacity && room?.capacity > parseInt(filters?.maxCapacity)) return false;
    if (filters?.availability !== 'all' && room?.availability !== filters?.availability) return false;
    return true;
  });

  useEffect(() => {
    setFilters(prev => ({ ...prev, resultCount: filteredRooms?.length }));
  }, [filteredRooms?.length]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      type: 'all',
      minCapacity: '',
      maxCapacity: '',
      availability: 'all',
      resultCount: rooms?.length
    });
  };

  const handleAddRoom = () => {
    setEditRoom(null);
    setIsAddModalOpen(true);
  };

  const handleEditRoom = (room) => {
    setEditRoom(room);
    setIsAddModalOpen(true);
  };

  const handleSaveRoom = (roomData) => {
    if (editRoom) {
      setRooms(prev => prev?.map(r => r?.id === editRoom?.id ? { ...r, ...roomData } : r));
    } else {
      const newRoom = {
        id: rooms?.length + 1,
        ...roomData,
        currentBookings: 0,
        availability: "Available"
      };
      setRooms(prev => [...prev, newRoom]);
    }
    setIsAddModalOpen(false);
    setEditRoom(null);
  };

  const handleViewBookings = (room) => {
    setSelectedRoom(room);
    setIsBookingsModalOpen(true);
  };

  const handleViewHistory = (room) => {
    setSelectedRoom(room);
    setIsHistoryModalOpen(true);
  };

  const handleImport = (results) => {
    console.log('Import results:', results);
    setTimeout(() => {
      setIsImportModalOpen(false);
    }, 2000);
  };

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const quickActions = [
    {
      label: 'Add Room',
      icon: 'Plus',
      variant: 'default',
      onClick: handleAddRoom
    },
    {
      label: 'Import Excel',
      icon: 'Upload',
      variant: 'outline',
      onClick: () => setIsImportModalOpen(true)
    },
    {
      label: 'Export Data',
      icon: 'Download',
      variant: 'outline',
      onClick: () => alert('Export functionality would be implemented here')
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
          userName={localStorage.getItem('userName') || 'Admin'}
          userRole="Administrator"
          onLogout={handleLogout}
          onMenuToggle={handleMenuToggle}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-foreground">Room Management</h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2 rounded-md transition-smooth ${
                    viewMode === 'table' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                  aria-label="Table view"
                >
                  <Icon name="Table" size={20} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-smooth ${
                    viewMode === 'grid' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                  aria-label="Grid view"
                >
                  <Icon name="LayoutGrid" size={20} />
                </button>
              </div>
            </div>
            <p className="text-muted-foreground">
              Configure and manage academic spaces with capacity and availability tracking
            </p>
          </div>

          <QuickActionPanel actions={quickActions} className="mb-6" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <RoomFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
              />
            </div>
            <div>
              <RoomUtilizationPanel utilizationData={utilizationData} />
            </div>
          </div>

          {viewMode === 'table' ? (
            <div className="bg-card border border-border rounded-lg shadow-soft overflow-hidden">
              <RoomTable
                rooms={filteredRooms}
                onEdit={handleEditRoom}
                onViewBookings={handleViewBookings}
                onViewHistory={handleViewHistory}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRooms?.map(room => (
                <RoomCard
                  key={room?.id}
                  room={room}
                  onEdit={handleEditRoom}
                  onViewBookings={handleViewBookings}
                  onViewHistory={handleViewHistory}
                />
              ))}
            </div>
          )}

          {filteredRooms?.length === 0 && (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <Icon name="Building2" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Rooms Found</h3>
              <p className="text-muted-foreground mb-6">
                No rooms match your current filter criteria. Try adjusting your filters or add a new room.
              </p>
            </div>
          )}
        </div>
      </div>
      <AddRoomModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditRoom(null);
        }}
        onSave={handleSaveRoom}
        editRoom={editRoom}
      />
      <BookingsModal
        isOpen={isBookingsModalOpen}
        onClose={() => {
          setIsBookingsModalOpen(false);
          setSelectedRoom(null);
        }}
        room={selectedRoom}
        bookings={mockBookings}
      />
      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setSelectedRoom(null);
        }}
        room={selectedRoom}
        history={mockHistory}
      />
      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImport={handleImport}
      />
    </div>
  );
};

export default RoomManagement;