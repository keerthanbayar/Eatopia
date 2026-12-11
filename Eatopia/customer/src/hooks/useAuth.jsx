// customer/src/hooks/useAuth.js
import { useState, useEffect, createContext, useContext } from 'react';
import { isAuthenticated, getUser, authAPI, removeToken } from '../utils/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuth, setIsAuth] = useState(false);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                if (isAuthenticated()) {
                    const userData = getUser();
                    setUser(userData);
                    setIsAuth(true);
                    
                    // Verify token is still valid
                    try {
                        await authAPI.getProfile();
                    } catch (error) {
                        // Token is invalid, clear auth
                        removeToken();
                        setUser(null);
                        setIsAuth(false);
                    }
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
            } finally {
                setLoading(false);
            }
        };

        initializeAuth();
    }, []);

    const login = async (credentials) => {
        try {
            const response = await authAPI.login(credentials);
            setUser(response.user);
            setIsAuth(true);
            return response;
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            await authAPI.logout();
            setUser(null);
            setIsAuth(false);
        } catch (error) {
            // Clear local state even if API call fails
            setUser(null);
            setIsAuth(false);
            throw error;
        }
    };

    const value = {
        user,
        isAuth,
        loading,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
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