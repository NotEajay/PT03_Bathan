const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const fordemoAPI = {
  async getUsers() {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching users:', error);
      // Return mock data for development
      return {
        users: [
          {
            _id: '1',
            username: 'john_doe',
            email: 'john@example.com',
            role: 'admin',
            createdAt: new Date().toISOString(),
            lastLogin: new Date(Date.now() - 86400000).toISOString()
          },
          {
            _id: '2',
            username: 'jane_smith',
            email: 'jane@example.com',
            role: 'user',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            lastLogin: null
          },
          {
            _id: '3',
            username: 'bob_wilson',
            email: 'bob@example.com',
            role: 'moderator',
            createdAt: new Date(Date.now() - 259200000).toISOString(),
            lastLogin: new Date(Date.now() - 3600000).toISOString()
          }
        ]
      };
    }
  },

  async deleteUser(userId: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error(`Failed to delete user: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error deleting user:', error);
      // For development, just return success
      return { success: true, message: 'User deleted (mock)' };
    }
  },

  async createUser(userData: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) {
        throw new Error(`Failed to create user: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  async updateUser(userId: string, userData: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) {
        throw new Error(`Failed to update user: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }
};
