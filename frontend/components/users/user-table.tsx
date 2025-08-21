'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import {
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  ChevronUp,
  ChevronDown,
  Search,
  Filter,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUserStore } from '@/store/users';
import { useAuthStore } from '@/store/auth';
import { User } from '@/lib/types';
import { cn } from '@/lib/utils';

interface UserTableProps {
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
  onViewUser: (user: User) => void;
}

export function UserTable({ onEditUser, onDeleteUser, onViewUser }: UserTableProps) {
  const [showActions, setShowActions] = useState<number | null>(null);
  const { 
    users, 
    searchQuery, 
    filterRole, 
    sortBy, 
    sortOrder,
    setSearchQuery,
    setFilterRole,
    setSorting,
    isLoading 
  } = useUserStore();
  const { user: currentUser } = useAuthStore();

  // Filter users based on current user role
  const getFilteredUsers = () => {
    // Ensure users is always an array
    const usersList = Array.isArray(users) ? users : [];
    let filteredUsers = usersList;

    // Role-based filtering
    if (currentUser?.role === 'manager') {
      // Managers can only see employees
      filteredUsers = filteredUsers.filter(user => user.role === 'employee');
    } else if (currentUser?.role === 'employee') {
      // Employees can only see themselves and other employees
      filteredUsers = filteredUsers.filter(user => 
        user.role === 'employee' || user.id === currentUser.id
      );
    }

    // Apply search filter
    if (searchQuery) {
      filteredUsers = filteredUsers.filter(user =>
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.role.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply role filter
    if (filterRole) {
      filteredUsers = filteredUsers.filter(user => user.role === filterRole);
    }

    // Apply sorting
    filteredUsers.sort((a, b) => {
      const aValue = a[sortBy as keyof User];
      const bValue = b[sortBy as keyof User];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue);
        return sortOrder === 'asc' ? comparison : -comparison;
      }
      
      return 0;
    });

    return filteredUsers;
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSorting(field, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSorting(field, 'asc');
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'destructive';
      case 'manager': return 'warning';
      case 'employee': return 'success';
      default: return 'secondary';
    }
  };

  const canEditUser = (user: User) => {
    if (currentUser?.role === 'admin') return true;
    if (currentUser?.role === 'manager' && user.role === 'employee') return true;
    if (currentUser?.role === 'employee' && user.id === currentUser.id) return true;
    return false;
  };

  const canDeleteUser = (user: User) => {
    if (currentUser?.role === 'admin' && user.id !== currentUser.id) return true;
    return false;
  };

  const filteredUsers = getFilteredUsers();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="skeleton h-12 w-12 rounded-full" />
                <div className="space-y-2 flex-1">
                  <div className="skeleton h-4 w-[200px]" />
                  <div className="skeleton h-3 w-[150px]" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="space-y-4">
        <CardTitle>User Management</CardTitle>
        
        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-3 py-2 border border-input bg-background rounded-md text-sm"
            >
              <option value="">All Roles</option>
              {currentUser?.role === 'admin' && (
                <>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                </>
              )}
              <option value="employee">Employee</option>
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Desktop Table */}
        <div className="hidden md:block">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">
                  <button
                    onClick={() => handleSort('firstName')}
                    className="flex items-center gap-1 font-medium hover:text-primary"
                  >
                    Name
                    {sortBy === 'firstName' && (
                      sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </th>
                <th className="text-left p-4">
                  <button
                    onClick={() => handleSort('email')}
                    className="flex items-center gap-1 font-medium hover:text-primary"
                  >
                    Email
                    {sortBy === 'email' && (
                      sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Last Login</th>
                <th className="text-right p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b hover:bg-muted/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium">
                          {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{user.firstName} {user.lastName}</p>
                        <p className="text-sm text-muted-foreground">{user.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{user.email}</td>
                  <td className="p-4">
                    <Badge variant={getRoleColor(user.role)} className="capitalize">
                      {user.role}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Badge variant={user.isActive ? 'success' : 'secondary'}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="p-4 text-muted-foreground">
                    {user.lastLogin ? format(new Date(user.lastLogin), 'MMM dd, yyyy') : 'Never'}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end">
                      <div className="relative">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setShowActions(showActions === user.id ? null : user.id)}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                        
                        {showActions === user.id && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setShowActions(null)}
                            />
                            <div className="absolute right-0 top-full mt-1 w-48 bg-background border rounded-lg shadow-lg z-20 animate-in slide-in-from-top-2 duration-200">
                              <div className="py-2">
                                <button
                                  onClick={() => {
                                    onViewUser(user);
                                    setShowActions(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent"
                                >
                                  <Eye className="h-4 w-4" />
                                  View Details
                                </button>
                                {canEditUser(user) && (
                                  <button 
                                    onClick={() => {
                                      onEditUser(user);
                                      setShowActions(null);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent"
                                  >
                                    <Edit className="h-4 w-4" />
                                    Edit User
                                  </button>
                                )}
                                {canDeleteUser(user) && (
                                  <button 
                                    onClick={() => {
                                      onDeleteUser(user);
                                      setShowActions(null);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                    Delete User
                                  </button>
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4 p-4">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium">
                      {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{user.firstName} {user.lastName}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex gap-2 mt-1">
                      <Badge variant={getRoleColor(user.role)} className="capitalize text-xs">
                        {user.role}
                      </Badge>
                      <Badge variant={user.isActive ? 'success' : 'secondary'} className="text-xs">
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowActions(showActions === user.id ? null : user.id)}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No users found matching your criteria.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}