from rest_framework import permissions


class IsAdminUser(permissions.BasePermission):
    """
    Custom permission to only allow admin users.
    """
    
    def has_permission(self, request, view):
        return (
            request.user and 
            request.user.is_authenticated and 
            request.user.role == 'admin'
        )


class IsManagerOrAdmin(permissions.BasePermission):
    """
    Custom permission to only allow manager or admin users.
    """
    
    def has_permission(self, request, view):
        return (
            request.user and 
            request.user.is_authenticated and 
            request.user.role in ['admin', 'manager']
        )


class IsOwnerOrManagerOrAdmin(permissions.BasePermission):
    """
    Custom permission to allow users to edit their own profile,
    or managers/admins to edit others.
    """
    
    def has_object_permission(self, request, view, obj):
        # Read permissions for any authenticated user
        if request.method in permissions.SAFE_METHODS:
            return request.user.is_authenticated
        
        # Write permissions
        if request.user.role == 'admin':
            return True
        elif request.user.role == 'manager':
            # Managers can edit employees but not admins
            return obj.role == 'employee'
        else:
            # Employees can only edit themselves
            return obj == request.user


class CanManageUsers(permissions.BasePermission):
    """
    Permission for user management operations
    """
    
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
            
        # Admin can do everything
        if request.user.role == 'admin':
            return True
            
        # Manager can view users but has limited edit permissions
        if request.user.role == 'manager':
            return request.method in ['GET', 'POST', 'PATCH', 'PUT']
            
        # Employees can only view their own profile
        return False
    
    def has_object_permission(self, request, view, obj):
        if not request.user.is_authenticated:
            return False
            
        # Admin can do everything
        if request.user.role == 'admin':
            return True
            
        # Manager permissions
        if request.user.role == 'manager':
            if request.method in permissions.SAFE_METHODS:
                # Managers can view all employees and other managers
                return obj.role in ['employee', 'manager']
            else:
                # Managers can only edit employees
                return obj.role == 'employee'
        
        # Employee permissions - only their own profile
        if request.user.role == 'employee':
            return obj == request.user
            
        return False
