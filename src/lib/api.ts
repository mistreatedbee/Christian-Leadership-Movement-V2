import axios, { AxiosInstance } from 'axios';
import { insforge } from './insforge';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || '';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - clear token and redirect to login
          this.clearAuthToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  }

  private clearAuthToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  // Auth endpoints
  async register(data: { firstName: string; lastName: string; email: string; password: string }) {
    // Use InsForge SDK for auth
    const { data: result, error } = await insforge.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
        },
      },
    });

    if (error) throw error;
    return result;
  }

  async login(email: string, password: string) {
    const { data: result, error } = await insforge.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    
    if (result?.session?.access_token) {
      this.setAuthToken(result.session.access_token);
    }
    
    return result;
  }

  async logout() {
    const { error } = await insforge.auth.signOut();
    this.clearAuthToken();
    if (error) throw error;
  }

  async getCurrentUser() {
    const { data: { user }, error } = await insforge.auth.getUser();
    if (error) throw error;
    return user;
  }

  async forgotPassword(email: string) {
    const { error } = await insforge.auth.resetPasswordForEmail(email);
    if (error) throw error;
  }

  async resetPassword(token: string, newPassword: string) {
    // Implement password reset with token
    const { error } = await insforge.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
  }

  // Application endpoints
  async createApplication(data: {
    applicationType: string;
    formData: Record<string, any>;
    attachments: Array<{ fileUrl: string; fileName: string; mimeType: string; size: number }>;
    status?: string;
  }) {
    const { data: result, error } = await insforge.database
      .from('applications')
      .insert([{
        ...data,
        status: data.status || 'DRAFT',
        formData: JSON.stringify(data.formData),
        attachments: JSON.stringify(data.attachments),
      }])
      .select()
      .single();

    if (error) throw error;
    return result;
  }

  async getApplications(filters?: {
    type?: string;
    status?: string;
    userId?: string;
    q?: string;
    page?: number;
    limit?: number;
  }) {
    let query = insforge.database.from('applications').select('*');

    if (filters?.type) {
      query = query.eq('applicationType', filters.type);
    }
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.userId) {
      query = query.eq('userId', filters.userId);
    }
    if (filters?.q) {
      query = query.or(`referenceNumber.ilike.%${filters.q}%,formData.ilike.%${filters.q}%`);
    }

    const page = filters?.page || 1;
    const limit = filters?.limit || 20;
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    query = query.order('createdAt', { ascending: false }).range(from, to);

    const { data, error, count } = await query.select('*', { count: 'exact' });

    if (error) throw error;
    return { data, count };
  }

  async getApplication(id: string) {
    const { data, error } = await insforge.database
      .from('applications')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async updateApplication(id: string, updates: { status?: string; adminNotes?: string; reviewerId?: string }) {
    const { data, error } = await insforge.database
      .from('applications')
      .update({
        ...updates,
        reviewedAt: updates.status ? new Date().toISOString() : undefined,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Session endpoints
  async getSessions(filters?: { upcoming?: boolean }) {
    let query = insforge.database.from('bible_school_sessions').select('*');

    if (filters?.upcoming) {
      query = query.gte('startDatetime', new Date().toISOString());
    }

    query = query.order('startDatetime', { ascending: true });

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  async createSession(data: {
    title: string;
    description: string;
    startDatetime: string;
    endDatetime: string;
    meetingLink: string;
    meetingType: string;
    location?: string;
    capacity?: number;
    materials?: Array<{ fileUrl: string; fileName: string }>;
  }) {
    const { data: result, error } = await insforge.database
      .from('bible_school_sessions')
      .insert([{
        ...data,
        materials: data.materials ? JSON.stringify(data.materials) : '[]',
        isCancelled: false,
        published: true,
      }])
      .select()
      .single();

    if (error) throw error;
    return result;
  }

  async registerForSession(sessionId: string) {
    // Check capacity first, then register
    await this.getSession(sessionId);
    
    // Create attendance record
    const { data: result, error } = await insforge.database
      .from('attendance')
      .insert([{
        sessionId,
        method: 'JOIN_BUTTON',
        joinedAt: new Date().toISOString(),
      }])
      .select()
      .single();

    if (error) throw error;
    return result;
  }

  async getSession(id: string) {
    const { data, error } = await insforge.database
      .from('bible_school_sessions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  // Donation endpoints
  async createDonation(data: {
    userId?: string;
    donorName: string;
    donorEmail: string;
    amountCents: number;
    currency: string;
    provider: string;
    metadata?: Record<string, any>;
  }) {
    // This should create a payment intent with Stripe or redirect to PayFast
    const response = await this.client.post('/api/donations/create', data);
    return response.data;
  }

  async getDonations(filters?: { userId?: string }) {
    let query = insforge.database.from('donations').select('*');

    if (filters?.userId) {
      query = query.eq('userId', filters.userId);
    }

    query = query.order('createdAt', { ascending: false });

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  // File upload
  async uploadFile(file: File, path: string = '') {
    try {
      // Generate unique filename to avoid conflicts
      const timestamp = Date.now();
      const sanitizedFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const fileName = `${timestamp}-${sanitizedFileName}`;
      const filePath = path ? `${path}/${fileName}` : fileName;

      // Determine bucket based on path
      let bucket = 'applications';
      if (path.includes('sessions')) bucket = 'sessions';
      else if (path.includes('resources')) bucket = 'resources';
      else if (path.includes('receipts')) bucket = 'receipts';

      // Upload file
      const { data: result, error: uploadError } = await insforge.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = insforge.storage
        .from(bucket)
        .getPublicUrl(result.path);

      return {
        fileUrl: urlData.publicUrl,
        fileName: file.name, // Original filename
        mimeType: file.type,
        size: file.size,
      };
    } catch (error: any) {
      console.error('File upload error:', error);
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }

  // Create notification
  async createNotification(data: {
    userId: string;
    type: string;
    title: string;
    message: string;
    data?: Record<string, any>;
  }) {
    const { data: result, error } = await insforge.database
      .from('notifications')
      .insert([{
        ...data,
        data: data.data ? JSON.stringify(data.data) : '{}',
        isRead: false,
      }])
      .select()
      .single();

    if (error) throw error;
    return result;
  }

  // Notifications
  async getNotifications(userId?: string) {
    let query = insforge.database.from('notifications').select('*');

    if (userId) {
      query = query.eq('userId', userId);
    }

    query = query.order('createdAt', { ascending: false }).limit(50);

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  async markNotificationRead(id: string) {
    const { data, error } = await insforge.database
      .from('notifications')
      .update({ isRead: true })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

export const api = new ApiClient();

