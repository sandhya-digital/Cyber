import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { INITIAL_USERS } from '../data/initialData';

export interface SystemEmail {
  id: string;
  to: string;
  subject: string;
  body: string;
  type: 'verification' | 'password_reset' | 'order_update' | 'invoice';
  code?: string;
  sentAt: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  role: Role;
  loginAs: (role: 'customer' | 'admin') => void;
  loginAsDemo: (role: 'customer' | 'admin') => Promise<void>;
  setUserAndToken: (user: User, token: string) => void;
  logout: () => void;
  registerUser: (data: { name: string; email: string; phone: string; company?: string }) => { verificationCode: string };
  verifyEmail: (code?: string) => boolean;
  updateProfile: (data: Partial<User>) => void;
  requestPasswordReset: (email: string) => { success: boolean; code: string; message: string };
  dispatchEmail: (email: Omit<SystemEmail, 'id' | 'sentAt'>) => void;
  systemEmails: SystemEmail[];
  isCustomer: boolean;
  isAdmin: boolean;
  isGuest: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('sandhya_token') || null;
  });

  const [systemEmails, setSystemEmails] = useState<SystemEmail[]>(() => {
    const saved = localStorage.getItem('sandhya_system_emails');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [
      {
        id: 'email-init-1',
        to: 'rohan.sharma@apextech.in',
        subject: 'Welcome to Sandhya Enterprises - Verify Your Account',
        body: 'Welcome to Sandhya Enterprises — ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ (A Trusted Place for All Your Online Services)! Your account verification code is 849201.',
        type: 'verification',
        code: '849201',
        sentAt: '2026-09-15T10:00:00.000Z'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sandhya_system_emails', JSON.stringify(systemEmails));
  }, [systemEmails]);

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sandhya_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('sandhya_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('sandhya_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('sandhya_token', token);
    } else {
      localStorage.removeItem('sandhya_token');
    }
  }, [token]);

  const setUserAndToken = (newUser: User, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
  };

  const loginAsDemo = async (targetRole: 'customer' | 'admin') => {
    const found = INITIAL_USERS.find((u) => u.role === targetRole);
    if (found) {
      const demoToken = `snv_token_${targetRole}_${Date.now()}`;
      setUser(found);
      setToken(demoToken);
    }
  };

  const loginAs = (targetRole: 'customer' | 'admin') => {
    loginAsDemo(targetRole);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('sandhya_user');
    localStorage.removeItem('sandhya_token');
  };

  const registerUser = (data: { name: string; email: string; phone: string; company?: string }) => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || 'Enterprise Client',
      role: 'customer',
      createdAt: new Date().toISOString(),
      isEmailVerified: false,
    };
    setUser(newUser);
    setToken(`snv_token_customer_${Date.now()}`);

    // Create simulated email
    const newEmail: SystemEmail = {
      id: `email-${Date.now()}`,
      to: data.email,
      subject: 'Verify your Sandhya Enterprises Account',
      body: `Welcome to Sandhya Enterprises! Your account verification code is ${code}. Please enter this in your dashboard to activate verified status.`,
      type: 'verification',
      code,
      sentAt: new Date().toISOString()
    };
    setSystemEmails((prev) => [newEmail, ...prev]);

    return { verificationCode: code };
  };

  const verifyEmail = (_code?: string): boolean => {
    if (!user) return false;
    const updated = { ...user, isEmailVerified: true };
    setUser(updated);
    return true;
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
  };

  const requestPasswordReset = (email: string) => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const resetEmail: SystemEmail = {
      id: `email-reset-${Date.now()}`,
      to: email,
      subject: 'Sandhya Enterprises - Password Reset Request',
      body: `A password reset was requested for your Sandhya Enterprises account. Your temporary authorization reset code is: ${code}.`,
      type: 'password_reset',
      code,
      sentAt: new Date().toISOString()
    };
    setSystemEmails((prev) => [resetEmail, ...prev]);
    return {
      success: true,
      code,
      message: `Reset code generated and dispatched to ${email}`
    };
  };

  const dispatchEmail = (email: Omit<SystemEmail, 'id' | 'sentAt'>) => {
    const entry: SystemEmail = {
      ...email,
      id: `email-adm-${Date.now()}`,
      sentAt: new Date().toISOString(),
    };
    setSystemEmails((prev) => [entry, ...prev]);
  };

  const role: Role = user ? user.role : 'guest';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        loginAs,
        loginAsDemo,
        setUserAndToken,
        logout,
        registerUser,
        verifyEmail,
        updateProfile,
        requestPasswordReset,
        dispatchEmail,
        systemEmails,
        isCustomer: role === 'customer',
        isAdmin: role === 'admin',
        isGuest: role === 'guest',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
