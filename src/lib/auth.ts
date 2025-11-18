import { api } from './api';

export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

class AuthService {
  private user: AuthUser | null = null;
  private listeners: Set<(user: AuthUser | null) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      // Load user from storage on init
      this.loadUser();
    }
  }

  private async loadUser() {
    try {
      const user = await api.getCurrentUser();
      this.setUser(user);
    } catch (error) {
      this.setUser(null);
    }
  }

  private setUser(user: AuthUser | null) {
    this.user = user;
    this.notifyListeners();
  }

  subscribe(listener: (user: AuthUser | null) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener(this.user));
  }

  async login(email: string, password: string) {
    const result = await api.login(email, password);
    if (result?.user) {
      this.setUser(result.user);
    }
    return result;
  }

  async register(data: { firstName: string; lastName: string; email: string; password: string }) {
    const result = await api.register(data);
    if (result?.user) {
      this.setUser(result.user);
    }
    return result;
  }

  async logout() {
    await api.logout();
    this.setUser(null);
  }

  getUser(): AuthUser | null {
    return this.user;
  }

  isAuthenticated(): boolean {
    return !!this.user;
  }

  isAdmin(): boolean {
    return this.user?.role === 'ADMIN' || this.user?.role === 'MODERATOR';
  }
}

export const authService = new AuthService();

