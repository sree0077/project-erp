import { create } from 'zustand';
import { UserState, CreateUserData } from '@/lib/types';
import { apiService } from '@/lib/api';

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  selectedUser: null,
  isLoading: false,
  error: null,
  searchQuery: '',
  filterRole: '',
  sortBy: 'firstName',
  sortOrder: 'asc',

  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const users = await apiService.getUsers();
      set({ users, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch users', 
        isLoading: false 
      });
    }
  },

  createUser: async (userData: CreateUserData) => {
    set({ isLoading: true, error: null });
    try {
      const newUser = await apiService.createUser(userData);
      set((state) => ({
        users: [...state.users, newUser],
        isLoading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to create user', 
        isLoading: false 
      });
      throw error;
    }
  },

  updateUser: async (id: number, userData) => {
    set({ isLoading: true, error: null });
    try {
      const updatedUser = await apiService.updateUser(id, userData);
      set((state) => ({
        users: state.users.map((user) =>
          user.id === id ? { ...user, ...updatedUser } : user
        ),
        selectedUser: state.selectedUser?.id === id 
          ? { ...state.selectedUser, ...updatedUser } 
          : state.selectedUser,
        isLoading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to update user', 
        isLoading: false 
      });
      throw error;
    }
  },

  deleteUser: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await apiService.deleteUser(id);
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
        selectedUser: state.selectedUser?.id === id ? null : state.selectedUser,
        isLoading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to delete user', 
        isLoading: false 
      });
      throw error;
    }
  },

  setSelectedUser: (user) => set({ selectedUser: user }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setFilterRole: (filterRole) => set({ filterRole }),
  setSorting: (sortBy, sortOrder) => set({ sortBy, sortOrder }),
}));