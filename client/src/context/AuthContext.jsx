import { createContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import {
  loginUser,
  registerUser,
  logoutUser,
  fetchProfile,
} from '../services/authService';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

/**
 * AuthProvider
 * ------------
 * Wraps the app and provides authentication state + actions to every
 * component via context. On mount, it attempts to silently fetch the
 * current user's profile using the httpOnly cookie — this is how a page
 * refresh "remembers" that you're logged in without storing anything
 * sensitive in localStorage.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check existing session

  // Attempt to restore session on first load
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const data = await fetchProfile();
        setUser(data.user);
      } catch {
        // No valid session — this is expected for logged-out visitors
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const register = useCallback(async (formData) => {
    const data = await registerUser(formData);
    setUser(data.user);
    return data;
  }, []);

  const login = useCallback(async (formData) => {
    const data = await loginUser(formData);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      // Even if the API call fails, clear local state so the UI stays consistent
    } finally {
      setUser(null);
      toast.success('Logged out successfully');
    }
  }, []);

  const updateLocalUser = useCallback((patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    register,
    login,
    logout,
    updateLocalUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
