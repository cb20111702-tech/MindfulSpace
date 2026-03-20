// Authentication service using localStorage
export type User = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  isPremium: boolean;
  premiumUntil?: string;
};

export type AuthSession = {
  user: User;
  token: string;
  expiresAt: string;
};

class AuthService {
  private SESSION_KEY = 'mindfulspace_session';
  private USERS_KEY = 'mindfulspace_users';

  // Get all users from localStorage
  private getUsers(): Record<string, User & { password: string }> {
    const usersJson = localStorage.getItem(this.USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : {};
  }

  // Save users to localStorage
  private saveUsers(users: Record<string, User & { password: string }>) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  // Generate a simple token
  private generateToken(): string {
    return btoa(Date.now() + Math.random().toString(36));
  }

  // Hash password (simple implementation for demo)
  private hashPassword(password: string): string {
    return btoa(password);
  }

  // Sign up new user
  signUp(email: string, password: string, name: string): { success: boolean; message: string; user?: User } {
    const users = this.getUsers();

    if (users[email]) {
      return { success: false, message: 'User already exists' };
    }

    const user: User = {
      id: Date.now().toString(),
      email,
      name,
      createdAt: new Date().toISOString(),
      isPremium: false,
    };

    users[email] = { ...user, password: this.hashPassword(password) };
    this.saveUsers(users);

    return { success: true, message: 'Account created successfully', user };
  }

  // Sign in user
  signIn(email: string, password: string): { success: boolean; message: string; session?: AuthSession } {
    const users = this.getUsers();
    const userRecord = users[email];

    if (!userRecord) {
      return { success: false, message: 'User not found' };
    }

    if (userRecord.password !== this.hashPassword(password)) {
      return { success: false, message: 'Invalid password' };
    }

    const { password: _, ...user } = userRecord;
    const token = this.generateToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days

    const session: AuthSession = {
      user,
      token,
      expiresAt,
    };

    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));

    return { success: true, message: 'Signed in successfully', session };
  }

  // Sign out user
  signOut() {
    localStorage.removeItem(this.SESSION_KEY);
  }

  // Get current session
  getSession(): AuthSession | null {
    const sessionJson = localStorage.getItem(this.SESSION_KEY);
    if (!sessionJson) return null;

    const session: AuthSession = JSON.parse(sessionJson);

    // Check if session expired
    if (new Date(session.expiresAt) < new Date()) {
      this.signOut();
      return null;
    }

    return session;
  }

  // Update user profile
  updateProfile(updates: Partial<User>): { success: boolean; message: string; user?: User } {
    const session = this.getSession();
    if (!session) {
      return { success: false, message: 'Not authenticated' };
    }

    const users = this.getUsers();
    const userRecord = users[session.user.email];

    if (!userRecord) {
      return { success: false, message: 'User not found' };
    }

    // Update user data
    const updatedUser = { ...userRecord, ...updates };
    users[session.user.email] = updatedUser;
    this.saveUsers(users);

    // Update session
    const { password: _, ...user } = updatedUser;
    session.user = user;
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));

    return { success: true, message: 'Profile updated successfully', user };
  }

  // Upgrade to premium
  upgradeToPremium(): { success: boolean; message: string; user?: User } {
    const session = this.getSession();
    if (!session) {
      return { success: false, message: 'Not authenticated' };
    }

    const users = this.getUsers();
    const userRecord = users[session.user.email];

    if (!userRecord) {
      return { success: false, message: 'User not found' };
    }

    // Set premium status
    const premiumUntil = new Date();
    premiumUntil.setFullYear(premiumUntil.getFullYear() + 1); // 1 year

    userRecord.isPremium = true;
    userRecord.premiumUntil = premiumUntil.toISOString();

    users[session.user.email] = userRecord;
    this.saveUsers(users);

    // Update session
    const { password: _, ...user } = userRecord;
    session.user = user;
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));

    return { success: true, message: 'Upgraded to premium successfully', user };
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getSession() !== null;
  }
}

export const authService = new AuthService();
