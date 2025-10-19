import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in on app start
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await axios.post('http://localhost:3000/auth/login', {
                email,
                password
            }, {
                withCredentials: true
            });

            if (response.data.user) {
                setUser(response.data.user);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                return { success: true, user: response.data.user };
            }
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data || 'Login failed' 
            };
        }
    };

    const signup = async (userData) => {
        try {
            const response = await axios.post('http://localhost:3000/auth/signup', userData, {
                withCredentials: true
            });

            return { success: true, message: 'Account created successfully!' };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data || 'Signup failed' 
            };
        }
    };

    const logout = async () => {
        try {
            await axios.post('http://localhost:3000/auth/logout', {}, {
                withCredentials: true
            });
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setUser(null);
            localStorage.removeItem('user');
        }
    };

    const value = {
        user,
        login,
        signup,
        logout,
        loading,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
