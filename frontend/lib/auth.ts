import { User, LoginCredentials } from './types';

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

class AuthService {
  private baseUrl = `${API_BASE_URL}/auth`;

  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const response = await fetch(`${this.baseUrl}/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();

    // Store token in localStorage if remember me is checked
    if (credentials.rememberMe) {
      localStorage.setItem('authToken', data.token);
    } else {
      sessionStorage.setItem('authToken', data.token);
    }

    // Map the user data to frontend format
    return {
      user: mapBackendUserToFrontend(data.user),
      token: data.token
    };
  }

  async logout(): Promise<void> {
    const token = this.getToken();
    if (token) {
      try {
        await fetch(`${this.baseUrl}/logout/`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }

    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
  }

  async getProfile(): Promise<User> {
    const token = this.getToken();
    if (!token) throw new Error('No authentication token');

    const response = await fetch(`${this.baseUrl}/profile/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch profile');
    }

    const data = await response.json();
    return mapBackendUserToFrontend(data);
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const token = this.getToken();
    if (!token) throw new Error('No authentication token');

    // Convert frontend data to backend format
    const backendData: any = {};
    if (data.firstName) backendData.first_name = data.firstName;
    if (data.lastName) backendData.last_name = data.lastName;
    if (data.department) backendData.department = data.department;
    if (data.phone) backendData.phone = data.phone;

    const response = await fetch(`${this.baseUrl}/profile/`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(backendData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Profile update failed');
    }

    const responseData = await response.json();
    return mapBackendUserToFrontend(responseData);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  }

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch {
      return true;
    }
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null && !this.isTokenExpired(token);
  }
}

export const authService = new AuthService();