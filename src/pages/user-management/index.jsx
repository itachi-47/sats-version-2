import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Icon from '../../components/AppIcon';
import apiClient from '../../lib/apiClient';
import { logoutAndRedirect } from '../../lib/logout';

const STAFF_DOMAIN = 'mitsgwalior.in';
const STUDENT_DOMAIN = 'mitsgwl.ac.in';

function validateEmailForRole(email, role) {
  const e = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return 'Invalid email address';

  if (role === 'student' && !e.endsWith(`@${STUDENT_DOMAIN}`)) {
    return `Student email must end with @${STUDENT_DOMAIN}`;
  }

  if (role === 'faculty' && !e.endsWith(`@${STAFF_DOMAIN}`)) {
    return `Faculty email must end with @${STAFF_DOMAIN}`;
  }

  return null;
}

const UserManagement = () => {
  const navigate = useNavigate();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [roleFilter, setRoleFilter] = useState('faculty');
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'faculty'
  });
  const [createErrors, setCreateErrors] = useState({});

  const emailPlaceholder = useMemo(() => {
    return createForm.role === 'student' ? `student@${STUDENT_DOMAIN}` : `staff@${STAFF_DOMAIN}`;
  }, [createForm.role]);

  const handleLogout = async () => {
    await logoutAndRedirect(navigate);
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiClient.get('/users', {
        params: {
          role: roleFilter,
          q: query || undefined
        }
      });
      setUsers(res.data?.users || []);
    } catch (e) {
      setError('Failed to load users. Make sure you are logged in as admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const openCreate = (role) => {
    setCreateErrors({});
    setCreateForm({ name: '', email: '', password: '', role });
    setShowCreate(true);
  };

  const validateCreate = () => {
    const next = {};
    if (!createForm.name.trim()) next.name = 'Name is required';

    const emailErr = validateEmailForRole(createForm.email, createForm.role);
    if (emailErr) next.email = emailErr;

    if (!createForm.password.trim()) next.password = 'Password is required';
    else if (createForm.password.length < 8) next.password = 'Password must be at least 8 characters';

    setCreateErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!validateCreate()) return;

    try {
      await apiClient.post('/users', {
        name: createForm.name,
        email: createForm.email,
        password: createForm.password,
        role: createForm.role
      });
      setShowCreate(false);
      await fetchUsers();
    } catch (err) {
      setCreateErrors({
        password: 'Failed to create user. Check email domain and whether the email already exists.'
      });
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete this user account?')) return;
    try {
      await apiClient.delete(`/users/${userId}`);
      setUsers(prev => prev.filter(u => u._id !== userId));
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedSidebar
        userRole="admin"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)} />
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
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">User Management</h1>
              <p className="text-muted-foreground">
                Create and manage Faculty and Student accounts (email domain based).
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => openCreate('faculty')} iconName="UserPlus">
                Add Faculty
              </Button>
              <Button variant="default" onClick={() => openCreate('student')} iconName="UserPlus" iconPosition="right">
                Add Student
              </Button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 shadow-soft mb-6">
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
              <div className="flex gap-2">
                <button
                  className={`px-3 py-2 rounded-md text-sm font-medium border ${
                    roleFilter === 'faculty' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border'
                  }`}
                  onClick={() => setRoleFilter('faculty')}
                >
                  Faculty
                </button>
                <button
                  className={`px-3 py-2 rounded-md text-sm font-medium border ${
                    roleFilter === 'student' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border'
                  }`}
                  onClick={() => setRoleFilter('student')}
                >
                  Students
                </button>
              </div>

              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  className="h-10 px-3 rounded-md border border-border bg-background text-sm"
                  placeholder="Search name/email"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <Button type="submit" variant="outline" iconName="Search">
                  Search
                </Button>
              </form>
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-6 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="bg-card border border-border rounded-lg shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/30">
                  <tr>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Name</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Email</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Role</th>
                    <th className="text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {loading ? (
                    <tr>
                      <td className="px-4 py-6 text-sm text-muted-foreground" colSpan={4}>Loading...</td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td className="px-4 py-6 text-sm text-muted-foreground" colSpan={4}>No users found.</td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u._id} className="hover:bg-muted/20">
                        <td className="px-4 py-3 text-sm text-foreground font-medium">{u.name}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{u.email}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="px-2 py-1 rounded-md bg-muted text-foreground text-xs font-medium">{u.role}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-right">
                          <button
                            onClick={() => handleDelete(u._id)}
                            className="inline-flex items-center gap-1 text-destructive hover:underline"
                          >
                            <Icon name="Trash2" size={16} />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg shadow-elevation w-full max-w-lg">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Create {createForm.role} account</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {createForm.role === 'student'
                    ? `Students must use @${STUDENT_DOMAIN}`
                    : `Faculty must use @${STAFF_DOMAIN}`}
                </p>
              </div>
              <button className="p-2 hover:bg-muted rounded-md" onClick={() => setShowCreate(false)} aria-label="Close">
                <Icon name="X" size={18} />
              </button>
            </div>

            <form className="p-5 space-y-4" onSubmit={handleCreate}>
              <Input
                type="text"
                name="name"
                label="Full Name"
                value={createForm.name}
                onChange={(e) => setCreateForm(prev => ({ ...prev, name: e.target.value }))}
                error={createErrors.name}
                required
              />

              <Input
                type="email"
                name="email"
                label="Email"
                placeholder={emailPlaceholder}
                value={createForm.email}
                onChange={(e) => setCreateForm(prev => ({ ...prev, email: e.target.value }))}
                error={createErrors.email}
                required
              />

              <Input
                type="password"
                name="password"
                label="Temporary Password"
                value={createForm.password}
                onChange={(e) => setCreateForm(prev => ({ ...prev, password: e.target.value }))}
                error={createErrors.password}
                required
              />

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="default" iconName="UserPlus" iconPosition="right">
                  Create
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
