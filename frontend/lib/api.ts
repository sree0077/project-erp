import { User, CreateUserData } from './types';
import { authService } from './auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Helper function to convert backend user data to frontend format
function mapBackendUserToFrontend(backendUser: any): User {
  return {
    id: backendUser.id,
    email: backendUser.email,
    firstName: backendUser.first_name,
    lastName: backendUser.last_name,
    role: backendUser.role,
    department: backendUser.department,
    phone: backendUser.phone,
    avatar: backendUser.avatar,
    isActive: backendUser.is_active,
    createdAt: backendUser.created_at,
    updatedAt: backendUser.updated_at,
    lastLogin: backendUser.last_login,
  };
}

// Helper function to convert frontend user data to backend format
function mapFrontendUserToBackend(frontendUser: any): any {
  return {
    email: frontendUser.email,
    first_name: frontendUser.firstName,
    last_name: frontendUser.lastName,
    role: frontendUser.role,
    department: frontendUser.department,
    phone: frontendUser.phone,
    password: frontendUser.password,
  };
}

class ApiService {
  private baseUrl = API_BASE_URL;

  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
    const token = authService.getToken();
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
      },
    };

    const response = await fetch(`${this.baseUrl}${endpoint}`, config);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // User Management
  async getUsers(): Promise<User[]> {
    const response = await this.makeRequest('/auth/users/');
    // Handle paginated response - extract results array
    const backendUsers = response.results || response;
    return backendUsers.map(mapBackendUserToFrontend);
  }

  async createUser(userData: CreateUserData): Promise<User> {
    const backendData = mapFrontendUserToBackend(userData);
    const response = await this.makeRequest('/auth/register/', {
      method: 'POST',
      body: JSON.stringify(backendData),
    });
    return mapBackendUserToFrontend(response.user || response);
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User> {
    const backendData = mapFrontendUserToBackend(userData);
    const response = await this.makeRequest(`/auth/users/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(backendData),
    });
    return mapBackendUserToFrontend(response);
  }

  async deleteUser(id: number): Promise<void> {
    return this.makeRequest(`/auth/users/${id}/`, {
      method: 'DELETE',
    });
  }

  async getUserById(id: number): Promise<User> {
    const response = await this.makeRequest(`/auth/users/${id}/`);
    return mapBackendUserToFrontend(response);
  }
}

export const apiService = new ApiService();