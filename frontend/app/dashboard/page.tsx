'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth';
import { useUserStore } from '@/store/users';
import { Users, UserPlus, User } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { users, fetchUsers } = useUserStore();

  useEffect(() => {
    if (user?.role && ['admin', 'manager'].includes(user.role)) {
      fetchUsers();
    }
  }, [user, fetchUsers]);

  // Ensure users is always an array
  const usersList = Array.isArray(users) ? users : [];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome, {user?.firstName} {user?.lastName}
        </h1>
        <p className="text-muted-foreground mt-2">
          Role: {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Unknown'}
        </p>
      </div>

      {/* Role-based Dashboard Content */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {/* Admin Dashboard */}
        {user?.role === 'admin' && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Total Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{usersList.length}</div>
                <p className="text-sm text-muted-foreground">
                  Active: {usersList.filter(u => u.isActive).length}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/dashboard/users">
                  <Button className="w-full">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Users
                  </Button>
                </Link>
                <Link href="/dashboard/profile">
                  <Button variant="outline" className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    My Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </>
        )}

        {/* Manager Dashboard */}
        {user?.role === 'manager' && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Employees
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {usersList.filter(u => u.role === 'employee').length}
                </div>
                <p className="text-sm text-muted-foreground">
                  Under your management
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/dashboard/users">
                  <Button className="w-full">
                    <Users className="h-4 w-4 mr-2" />
                    View Employees
                  </Button>
                </Link>
                <Link href="/dashboard/profile">
                  <Button variant="outline" className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    My Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </>
        )}

        {/* Employee Dashboard */}
        {user?.role === 'employee' && (
          <Card>
            <CardHeader>
              <CardTitle>My Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Department: {user.department || 'Not assigned'}
              </p>
              <Link href="/dashboard/profile">
                <Button className="w-full">
                  <User className="h-4 w-4 mr-2" />
                  View Profile
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

      </div>
    </div>
  );
}