'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserTable } from '@/components/users/user-table';
import { UserForm } from '@/components/users/user-form';
import { UserDetailsModal } from '@/components/users/user-details-modal';
import { useAuthStore } from '@/store/auth';
import { useUserStore } from '@/store/users';
import { User } from '@/lib/types';

export default function UsersPage() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState<User | null>(null);
  const [viewUserId, setViewUserId] = useState<number | null>(null);
  
  const { user: currentUser } = useAuthStore();
  const { fetchUsers, deleteUser } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setShowForm(true);
  };

  const handleDeleteUser = (user: User) => {
    setShowDeleteDialog(user);
  };

  const handleViewUser = (user: User) => {
    setViewUserId(user.id);
  };

  const confirmDelete = async () => {
    if (showDeleteDialog) {
      try {
        await deleteUser(showDeleteDialog.id);
      } catch (error) {
        console.error('Failed to delete user:', error);
      } finally {
        setShowDeleteDialog(null);
      }
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedUser(null);
  };

  // Check if current user can manage users
  const canManageUsers = currentUser?.role === 'admin';

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage your team members and their permissions
          </p>
        </div>
        
        {canManageUsers && (
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        )}
      </div>

      {/* User Table */}
      <UserTable
        onEditUser={handleEditUser}
        onDeleteUser={handleDeleteUser}
        onViewUser={handleViewUser}
      />

      {/* User Form Modal */}
      {showForm && (
        <UserForm 
          user={selectedUser} 
          onClose={handleCloseForm}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background border rounded-lg p-6 max-w-md w-full animate-in zoom-in-95 duration-200">
            <h3 className="font-semibold text-lg mb-2">Confirm Deletion</h3>
            <p className="text-muted-foreground mb-6">
              Are you sure you want to delete {showDeleteDialog.firstName} {showDeleteDialog.lastName}? 
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button 
                variant="outline" 
                onClick={() => setShowDeleteDialog(null)}
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={confirmDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* User Details Modal */}
      {viewUserId && (
        <UserDetailsModal
          userId={viewUserId}
          onClose={() => setViewUserId(null)}
        />
      )}
    </div>
  );
}