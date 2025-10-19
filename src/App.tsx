import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { fordemoAPI } from '../services/api';
import { 
  Search, 
  User,
  Mail,
  Menu, 
  X, 
  Users as UsersIcon
} from 'lucide-react';

// Embedded CSS Styles
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background-color: #f9fafb;
    color: #111827;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }
  
  .bg-white { background-color: #ffffff; }
  .bg-gray-50 { background-color: #f9fafb; }
  .bg-gray-100 { background-color: #f3f4f6; }
  .bg-gray-200 { background-color: #e5e7eb; }
  .bg-gray-300 { background-color: #d1d5db; }
  .bg-gray-400 { background-color: #9ca3af; }
  .bg-gray-500 { background-color: #6b7280; }
  .bg-gray-600 { background-color: #4b5563; }
  .bg-gray-700 { background-color: #374151; }
  .bg-gray-800 { background-color: #1f2937; }
  .bg-gray-900 { background-color: #111827; }
  
  .bg-primary-50 { background-color: #eff6ff; }
  .bg-primary-100 { background-color: #dbeafe; }
  .bg-primary-600 { background-color: #2563eb; }
  .bg-primary-700 { background-color: #1d4ed8; }
  
  .bg-green-100 { background-color: #dcfce7; }
  .bg-green-500 { background-color: #22c55e; }
  .bg-green-600 { background-color: #16a34a; }
  .bg-green-800 { background-color: #166534; }
  
  .bg-blue-100 { background-color: #dbeafe; }
  .bg-blue-600 { background-color: #2563eb; }
  
  .bg-red-100 { background-color: #fee2e2; }
  .bg-red-800 { background-color: #991b1b; }
  
  .bg-purple-100 { background-color: #f3e8ff; }
  .bg-purple-800 { background-color: #6b21a8; }
  
  .bg-yellow-100 { background-color: #fef3c7; }
  .bg-yellow-800 { background-color: #92400e; }
  
  .text-white { color: #ffffff; }
  .text-gray-400 { color: #9ca3af; }
  .text-gray-500 { color: #6b7280; }
  .text-gray-600 { color: #4b5563; }
  .text-gray-700 { color: #374151; }
  .text-gray-800 { color: #1f2937; }
  .text-gray-900 { color: #111827; }
  
  .text-primary-100 { color: #dbeafe; }
  .text-primary-600 { color: #2563eb; }
  .text-primary-700 { color: #1d4ed8; }
  
  .text-green-600 { color: #16a34a; }
  .text-green-800 { color: #166534; }
  
  .text-blue-600 { color: #2563eb; }
  .text-blue-800 { color: #1e40af; }
  
  .text-red-800 { color: #991b1b; }
  .text-purple-800 { color: #6b21a8; }
  .text-yellow-800 { color: #92400e; }
  
  .border-gray-200 { border-color: #e5e7eb; }
  .border-gray-300 { border-color: #d1d5db; }
  
  .shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
  .shadow-md { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
  
  .rounded-lg { border-radius: 0.5rem; }
  .rounded-xl { border-radius: 0.75rem; }
  .rounded-full { border-radius: 9999px; }
  
  .border { border-width: 1px; }
  .border-b { border-bottom-width: 1px; }
  .border-t { border-top-width: 1px; }
  
  .p-2 { padding: 0.5rem; }
  .p-3 { padding: 0.75rem; }
  .p-4 { padding: 1rem; }
  .p-6 { padding: 1.5rem; }
  .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
  .px-4 { padding-left: 1rem; padding-right: 1rem; }
  .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
  .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
  .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
  .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
  .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
  .py-12 { padding-top: 3rem; padding-bottom: 3rem; }
  .pl-10 { padding-left: 2.5rem; }
  
  .m-4 { margin: 1rem; }
  .mb-2 { margin-bottom: 0.5rem; }
  .mb-4 { margin-bottom: 1rem; }
  .mb-6 { margin-bottom: 1.5rem; }
  .ml-1 { margin-left: 0.25rem; }
  .ml-4 { margin-left: 1rem; }
  .mr-1 { margin-right: 0.25rem; }
  .mt-2 { margin-top: 0.5rem; }
  .mt-4 { margin-top: 1rem; }
  .mt-6 { margin-top: 1.5rem; }
  .mx-auto { margin-left: auto; margin-right: auto; }
  
  .h-3 { height: 0.75rem; }
  .h-4 { height: 1rem; }
  .h-5 { height: 1.25rem; }
  .h-6 { height: 1.5rem; }
  .h-8 { height: 2rem; }
  .h-10 { height: 2.5rem; }
  .h-12 { height: 3rem; }
  .h-16 { height: 4rem; }
  .h-64 { height: 16rem; }
  
  .w-3 { width: 0.75rem; }
  .w-4 { width: 1rem; }
  .w-5 { width: 1.25rem; }
  .w-6 { width: 1.5rem; }
  .w-8 { width: 2rem; }
  .w-10 { width: 2.5rem; }
  .w-12 { width: 3rem; }
  
  .min-h-screen { min-height: 100vh; }
  .min-w-0 { min-width: 0; }
  .min-w-full { min-width: 100%; }
  
  .flex { display: flex; }
  .hidden { display: none; }
  .block { display: block; }
  .inline-flex { display: inline-flex; }
  .table { display: table; }
  .table-row { display: table-row; }
  .table-cell { display: table-cell; }
  
  .flex-col { flex-direction: column; }
  .flex-row { flex-direction: row; }
  .flex-1 { flex: 1 1 0%; }
  .flex-shrink-0 { flex-shrink: 0; }
  .items-center { align-items: center; }
  .items-start { align-items: flex-start; }
  .justify-between { justify-content: space-between; }
  .justify-center { justify-content: center; }
  
  .space-x-1 > * + * { margin-left: 0.25rem; }
  .space-x-2 > * + * { margin-left: 0.5rem; }
  .space-x-3 > * + * { margin-left: 0.75rem; }
  .space-x-4 > * + * { margin-left: 1rem; }
  .space-x-8 > * + * { margin-left: 2rem; }
  .space-y-1 > * + * { margin-top: 0.25rem; }
  .space-y-4 > * + * { margin-top: 1rem; }
  .space-y-6 > * + * { margin-top: 1.5rem; }
  
  .relative { position: relative; }
  .absolute { position: absolute; }
  .top-1/2 { top: 50%; }
  .left-3 { left: 0.75rem; }
  .transform { transform: translateZ(0); }
  .-translate-y-1/2 { transform: translateY(-50%); }
  
  .text-xs { font-size: 0.75rem; line-height: 1rem; }
  .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
  .text-base { font-size: 1rem; line-height: 1.5rem; }
  .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
  .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
  .text-2xl { font-size: 1.5rem; line-height: 2rem; }
  
  .font-medium { font-weight: 500; }
  .font-semibold { font-weight: 600; }
  .font-bold { font-weight: 700; }
  
  .uppercase { text-transform: uppercase; }
  .tracking-wider { letter-spacing: 0.05em; }
  
  .whitespace-nowrap { white-space: nowrap; }
  .text-left { text-align: left; }
  .text-center { text-align: center; }
  
  .divide-y > * + * { border-top-width: 1px; }
  .divide-y > * + * { border-top-color: #e5e7eb; }
  
  .overflow-hidden { overflow: hidden; }
  .overflow-x-auto { overflow-x: auto; }
  
  .hover\\:bg-gray-50:hover { background-color: #f9fafb; }
  .hover\\:bg-gray-100:hover { background-color: #f3f4f6; }
  .hover\\:bg-gray-300:hover { background-color: #d1d5db; }
  .hover\\:bg-gray-900:hover { background-color: #111827; }
  .hover\\:bg-primary-50:hover { background-color: #eff6ff; }
  .hover\\:bg-primary-700:hover { background-color: #1d4ed8; }
  .hover\\:bg-red-100:hover { background-color: #fee2e2; }
  .hover\\:bg-purple-100:hover { background-color: #f3e8ff; }
  .hover\\:bg-blue-100:hover { background-color: #dbeafe; }
  .hover\\:bg-green-100:hover { background-color: #dcfce7; }
  .hover\\:bg-yellow-100:hover { background-color: #fef3c7; }
  
  .hover\\:text-gray-900:hover { color: #111827; }
  .hover\\:text-primary-600:hover { color: #2563eb; }
  .hover\\:text-primary-700:hover { color: #1d4ed8; }
  
  .hover\\:shadow-md:hover { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
  
  .focus\\:outline-none:focus { outline: 2px solid transparent; outline-offset: 2px; }
  .focus\\:ring-2:focus { box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #2563eb; }
  .focus\\:ring-inset:focus { box-shadow: inset 0 0 0 2px #ffffff, inset 0 0 0 4px #2563eb; }
  .focus\\:ring-primary-500:focus { box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #3b82f6; }
  .focus\\:ring-gray-500:focus { box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #6b7280; }
  .focus\\:border-transparent:focus { border-color: transparent; }
  
  .transition-colors { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; }
  .transition-shadow { transition-property: box-shadow; }
  .duration-200 { transition-duration: 200ms; }
  
  .bg-gradient-to-r { background-image: linear-gradient(to right, var(--tw-gradient-stops)); }
  .from-primary-600 { --tw-gradient-from: #2563eb; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(37, 99, 235, 0)); }
  .to-primary-700 { --tw-gradient-to: #1d4ed8; }
  
  .animate-spin { animation: spin 1s linear infinite; }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  .card {
    background-color: #ffffff;
    border-radius: 0.75rem;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    border: 1px solid #e5e7eb;
    padding: 1.5rem;
    transition: box-shadow 200ms;
  }
  
  .card:hover {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  }
  
  .input-field {
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 2.5rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.75rem;
    transition: all 200ms;
    font-size: 0.875rem;
    line-height: 1.25rem;
    background-color: #ffffff;
  }
  
  .input-field:focus {
    outline: none;
    box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #2563eb;
    border-color: #2563eb;
    background-color: #ffffff;
  }
  
  .input-field:hover {
    border-color: #d1d5db;
  }
  
  .input-field::placeholder {
    color: #9ca3af;
    font-weight: 400;
  }
  
  .btn-primary {
    background-color: #2563eb;
    color: #ffffff;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    transition: background-color 200ms;
    border: none;
    cursor: pointer;
  }
  
  .btn-primary:hover {
    background-color: #1d4ed8;
  }
  
  .btn-primary:focus {
    outline: none;
    box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #3b82f6;
  }
  
  .btn-secondary {
    background-color: #e5e7eb;
    color: #374151;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    transition: background-color 200ms;
    border: none;
    cursor: pointer;
  }
  
  .btn-secondary:hover {
    background-color: #d1d5db;
  }
  
  .btn-secondary:focus {
    outline: none;
    box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #6b7280;
  }
  
  @media (min-width: 768px) {
    .md\\:flex { display: flex; }
    .md\\:hidden { display: none; }
    .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .md\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .md\\:space-x-8 > * + * { margin-left: 2rem; }
    .md\\:mt-0 { margin-top: 0; }
  }
  
  @media (min-width: 1024px) {
    .lg\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  
  .grid { display: grid; }
  .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
  .gap-6 { gap: 1.5rem; }
`;



// Header Component
const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Users', href: '/', icon: UsersIcon },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Fordemo</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Users Page Component
const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize filteredUsers when users change
  useEffect(() => {
    setFilteredUsers(users);
  }, [users]);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm]);



  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      
      // Fetch users from your real backend
      const response: any = await fordemoAPI.getUsers();
      
      // Transform backend data to match our User interface
      const realUsers = (response?.users || []).map((backendUser: any) => ({
        id: backendUser._id || backendUser.id,
        name: backendUser.username || 'Unknown User',
        email: backendUser.email || `${backendUser.username}@example.com`,
        role: backendUser.role || 'user',
        status: 'active', // Default to active since backend doesn't have status
        createdAt: backendUser.createdAt || new Date().toISOString(),
        lastLogin: backendUser.lastLogin || null
      }));
      
      setUsers(realUsers);
    } catch (error) {
      console.error('Error fetching users from backend:', error);
      // Set empty array on error
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = users;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  };

  // Handle Create User
  const handleCreateUser = () => {
    // For now, just show an alert. You can implement a modal or form later
    alert('Create User functionality - Implement modal/form here');
  };

  // Handle Edit User
  const handleEditUser = (user: any) => {
    // For now, just show an alert. You can implement a modal or form later
    alert(`Edit User: ${user.name} (${user.email})`);
  };

  // Handle Delete User
  const handleDeleteUser = async (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await fordemoAPI.deleteUser(userId);
        // Refresh the users list
        fetchUsers();
        alert('User deleted successfully!');
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user. Please try again.');
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, string> = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[status] || statusConfig.active}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getRoleBadge = (role: string) => {
    const roleConfig: Record<string, string> = {
      admin: 'bg-red-100 text-red-800',
      moderator: 'bg-purple-100 text-purple-800',
      user: 'bg-blue-100 text-blue-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleConfig[role] || roleConfig.user}`}>
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage users in your backend database</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={() => handleCreateUser()}
            className="btn-primary flex items-center space-x-2"
          >
            <span>+</span>
            <span>Create User</span>
          </button>
          <div className="text-sm text-gray-500">
            {filteredUsers.length} of {users.length} users
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
            style={{ fontSize: '14px' }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              style={{ fontSize: '18px', fontWeight: 'bold' }}
            >
              ×
            </button>
          )}
        </div>
        {searchTerm && (
          <div className="mt-2 text-sm text-gray-500">
            Searching for: "{searchTerm}" • {filteredUsers.length} results
          </div>
        )}
      </div>

      {/* Users Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(user.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.lastLogin 
                      ? new Date(user.lastLogin).toLocaleDateString()
                      : 'Never'
                    }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <User className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No users found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm
                ? 'Try adjusting your search criteria.'
                : 'No users in your backend database.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container py-8">
          <Routes>
            <Route path="/" element={<UsersPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

// Inject CSS styles
const styleSheet = document.createElement('style');
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);




