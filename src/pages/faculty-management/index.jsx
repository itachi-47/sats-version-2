import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import { logoutAndRedirect } from '../../lib/logout';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import QuickActionPanel from '../../components/ui/QuickActionPanel';
import FacultyTableHeader from './components/FacultyTableHeader.jsx';
import FacultyTableRow from './components/FacultyTableRow';
import FacultyFilters from './components/FacultyFilters';
import FacultyFormModal from './components/FacultyFormModal';
import WorkloadAnalysisModal from './components/WorkloadAnalysisModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import ImportExcelModal from './components/ImportExcelModal';
import MobileFacultyCard from './components/MobileFacultyCard';
import Icon from '../../components/AppIcon';

const FacultyManagement = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isWorkloadModalOpen, setIsWorkloadModalOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [deletingFaculty, setDeletingFaculty] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState([]);
  const [viewingWorkload, setViewingWorkload] = useState(null);

  const [facultyList, setFacultyList] = useState([
    {
      id: 1,
      facultyId: 'FAC001',
      name: 'Dr. Sarah Johnson',
      department: 'Computer Science',
      designation: 'Professor',
      email: 'sarah.johnson@academic.edu',
      phone: '+1-555-0101',
      subjects: ['Data Structures', 'Software Engineering'],
      currentHours: 12,
      maxHours: 18,
      status: 'Active'
    },
    {
      id: 2,
      facultyId: 'FAC002',
      name: 'Prof. Michael Chen',
      department: 'Computer Science',
      designation: 'Associate Professor',
      email: 'michael.chen@academic.edu',
      phone: '+1-555-0102',
      subjects: ['Database Systems Lab', 'Final Year Project'],
      currentHours: 10,
      maxHours: 16,
      status: 'Active'
    },
    {
      id: 3,
      facultyId: 'FAC003',
      name: 'Dr. Emily Rodriguez',
      department: 'Information Technology',
      designation: 'Assistant Professor',
      email: 'emily.rodriguez@academic.edu',
      phone: '+1-555-0103',
      subjects: ['Operating Systems', 'Web Development'],
      currentHours: 15,
      maxHours: 18,
      status: 'Active'
    },
    {
      id: 4,
      facultyId: 'FAC004',
      name: 'Prof. David Kumar',
      department: 'Computer Science',
      designation: 'Associate Professor',
      email: 'david.kumar@academic.edu',
      phone: '+1-555-0104',
      subjects: ['Computer Networks Lab'],
      currentHours: 8,
      maxHours: 16,
      status: 'Active'
    },
    {
      id: 5,
      facultyId: 'FAC005',
      name: 'Dr. Lisa Anderson',
      department: 'Computer Science',
      designation: 'Professor',
      email: 'lisa.anderson@academic.edu',
      phone: '+1-555-0105',
      subjects: ['Machine Learning Seminar'],
      currentHours: 18,
      maxHours: 18,
      status: 'Active'
    },
    {
      id: 6,
      facultyId: 'FAC006',
      name: 'Prof. Robert Taylor',
      department: 'Information Technology',
      designation: 'Assistant Professor',
      email: 'robert.taylor@academic.edu',
      phone: '+1-555-0106',
      subjects: ['Cloud Computing'],
      currentHours: 6,
      maxHours: 16,
      status: 'On Leave'
    }
  ]);

  const [filters, setFilters] = useState({
    search: '',
    department: 'all',
    designation: 'all',
    workload: 'all',
    status: 'all'
  });

  const [sortConfig, setSortConfig] = useState({
    key: 'facultyId',
    direction: 'asc'
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      department: 'all',
      designation: 'all',
      workload: 'all',
      status: 'all'
    });
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectFaculty = (id, checked) => {
    if (checked) {
      setSelectedFaculty(prev => [...prev, id]);
    } else {
      setSelectedFaculty(prev => prev?.filter(facId => facId !== id));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedFaculty(filteredAndSortedFaculty?.map(f => f?.id));
    } else {
      setSelectedFaculty([]);
    }
  };

  const getWorkloadStatus = (currentHours, maxHours) => {
    const percentage = (currentHours / maxHours) * 100;
    if (percentage >= 100) return 'overloaded';
    if (percentage >= 80) return 'high';
    if (percentage >= 50) return 'moderate';
    return 'low';
  };

  const filteredAndSortedFaculty = facultyList?.filter(faculty => {
    const matchesSearch = faculty?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                        faculty?.facultyId?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                        faculty?.email?.toLowerCase()?.includes(filters?.search?.toLowerCase());
    const matchesDepartment = filters?.department === 'all' || faculty?.department === filters?.department;
    const matchesDesignation = filters?.designation === 'all' || faculty?.designation === filters?.designation;
    const matchesStatus = filters?.status === 'all' || faculty?.status === filters?.status;
    
    const workloadStatus = getWorkloadStatus(faculty?.currentHours, faculty?.maxHours);
    const matchesWorkload = filters?.workload === 'all' || workloadStatus === filters?.workload;
    
    return matchesSearch && matchesDepartment && matchesDesignation && matchesWorkload && matchesStatus;
  })?.sort((a, b) => {
    const aValue = a?.[sortConfig?.key];
    const bValue = b?.[sortConfig?.key];
    
    if (sortConfig?.direction === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleAddFaculty = () => {
    setEditingFaculty(null);
    setIsFormModalOpen(true);
  };

  const handleEditFaculty = (faculty) => {
    setEditingFaculty(faculty);
    setIsFormModalOpen(true);
  };

  const handleDeleteFaculty = (faculty) => {
    setDeletingFaculty(faculty);
    setIsDeleteModalOpen(true);
  };

  const handleViewWorkload = (faculty) => {
    setViewingWorkload(faculty);
    setIsWorkloadModalOpen(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingFaculty) {
      setFacultyList(prev => prev?.map(f => f?.id === editingFaculty?.id ? { ...formData, id: f?.id } : f));
    } else {
      const newFaculty = {
        ...formData,
        id: Math.max(...facultyList?.map(f => f?.id)) + 1
      };
      setFacultyList(prev => [...prev, newFaculty]);
    }
  };

  const handleConfirmDelete = () => {
    if (deletingFaculty) {
      setFacultyList(prev => prev?.filter(f => f?.id !== deletingFaculty?.id));
      setDeletingFaculty(null);
      setIsDeleteModalOpen(false);
    }
  };

  const handleBulkDelete = () => {
    setFacultyList(prev => prev?.filter(f => !selectedFaculty?.includes(f?.id)));
    setSelectedFaculty([]);
  };

  const handleBulkExport = () => {
    alert('Export functionality would be implemented here');
  };

  const handleImportExcel = (file) => {
    alert(`Import functionality would process: ${file?.name}`);
  };

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const quickActions = [
    {
      label: 'Add Faculty',
      icon: 'Plus',
      variant: 'default',
      onClick: handleAddFaculty
    },
    {
      label: 'Import Excel',
      icon: 'Upload',
      variant: 'outline',
      onClick: () => setIsImportModalOpen(true)
    },
    {
      label: 'Export All',
      icon: 'Download',
      variant: 'outline',
      onClick: () => alert('Export all functionality would be implemented here')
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
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />

        <BreadcrumbTrail />

        <div className="main-content-inner">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Faculty Management</h1>
            <p className="text-muted-foreground">
              Manage faculty profiles, track workload distribution, and configure teaching assignments
            </p>
          </div>

          <QuickActionPanel actions={quickActions} className="mb-6" />

          <FacultyFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {selectedFaculty?.length > 0 && (
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                {selectedFaculty?.length} faculty member{selectedFaculty?.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleBulkExport}
                  className="px-3 py-1.5 text-sm border border-border rounded-md hover:bg-accent transition-colors"
                >
                  <Icon name="Download" size={16} className="inline mr-1" />
                  Export
                </button>
                <button
                  onClick={handleBulkDelete}
                  className="px-3 py-1.5 text-sm bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors"
                >
                  <Icon name="Trash2" size={16} className="inline mr-1" />
                  Delete
                </button>
                <button
                  onClick={() => setSelectedFaculty([])}
                  className="px-3 py-1.5 text-sm border border-border rounded-md hover:bg-accent transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          <div className="bg-card border border-border rounded-lg shadow-soft overflow-hidden">
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <FacultyTableHeader
                  sortConfig={sortConfig}
                  onSort={handleSort}
                  allSelected={selectedFaculty?.length === filteredAndSortedFaculty?.length && filteredAndSortedFaculty?.length > 0}
                  onSelectAll={handleSelectAll}
                />
                <tbody>
                  {filteredAndSortedFaculty?.length > 0 ? (
                    filteredAndSortedFaculty?.map(faculty => (
                      <FacultyTableRow
                        key={faculty?.id}
                        faculty={faculty}
                        onEdit={handleEditFaculty}
                        onDelete={handleDeleteFaculty}
                        onViewWorkload={handleViewWorkload}
                        isSelected={selectedFaculty?.includes(faculty?.id)}
                        onSelect={handleSelectFaculty}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="px-4 py-12 text-center">
                        <Icon name="Users" size={48} className="mx-auto mb-4 text-muted-foreground" />
                        <p className="text-muted-foreground">No faculty members found</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Try adjusting your filters or add a new faculty member
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="md:hidden p-4">
              {filteredAndSortedFaculty?.length > 0 ? (
                filteredAndSortedFaculty?.map(faculty => (
                  <MobileFacultyCard
                    key={faculty?.id}
                    faculty={faculty}
                    onEdit={handleEditFaculty}
                    onDelete={handleDeleteFaculty}
                    onViewWorkload={handleViewWorkload}
                    isSelected={selectedFaculty?.includes(faculty?.id)}
                    onSelect={handleSelectFaculty}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <Icon name="Users" size={48} className="mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No faculty members found</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Try adjusting your filters or add a new faculty member
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Showing {filteredAndSortedFaculty?.length} of {facultyList?.length} faculty members
            </span>
            <span>
              {selectedFaculty?.length > 0 && `${selectedFaculty?.length} selected`}
            </span>
          </div>
        </div>
      </div>

      <FacultyFormModal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingFaculty(null);
        }}
        onSubmit={handleFormSubmit}
        editingFaculty={editingFaculty}
        existingIds={facultyList?.map(f => f?.facultyId)}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingFaculty(null);
        }}
        onConfirm={handleConfirmDelete}
        facultyName={deletingFaculty?.name}
      />

      <ImportExcelModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImport={handleImportExcel}
      />

      <WorkloadAnalysisModal
        isOpen={isWorkloadModalOpen}
        onClose={() => {
          setIsWorkloadModalOpen(false);
          setViewingWorkload(null);
        }}
        faculty={viewingWorkload}
      />
    </div>
  );
};

export default FacultyManagement;