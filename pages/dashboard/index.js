import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/router';

const Dashboard = () => {
    const { user, logout, loading } = useAuth();
    const router = useRouter();

    React.useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    const handleLogout = async () => {
        try {
            await logout();
            router.push('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }}>
                <div className="spinner"></div>
                <p style={{ color: 'white', fontSize: '18px' }}>Loading...</p>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px'
        }}>
            {/* Header */}
            <div style={{
                background: 'white',
                borderRadius: '20px',
                padding: '20px 30px',
                marginBottom: '30px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap'
            }}>
                <div>
                    <h1 style={{
                        fontSize: '28px',
                        fontWeight: 'bold',
                        color: '#333',
                        marginBottom: '5px'
                    }}>
                        Welcome back, {user.name}!
                    </h1>
                    <p style={{ color: '#666', fontSize: '16px' }}>
                        Here's your dashboard overview
                    </p>
                </div>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: '12px 24px',
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-1px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    Logout
                </button>
            </div>

            {/* User Info Card */}
            <div style={{
                background: 'white',
                borderRadius: '20px',
                padding: '30px',
                marginBottom: '30px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
                <h2 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: '20px'
                }}>
                    User Information
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px'
                }}>
                    <div style={{
                        padding: '20px',
                        background: '#f8f9fa',
                        borderRadius: '12px',
                        border: '1px solid #e9ecef'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            color: '#666',
                            marginBottom: '8px'
                        }}>
                            Full Name
                        </h3>
                        <p style={{
                            fontSize: '18px',
                            fontWeight: 'bold',
                            color: '#333'
                        }}>
                            {user.name}
                        </p>
                    </div>
                    <div style={{
                        padding: '20px',
                        background: '#f8f9fa',
                        borderRadius: '12px',
                        border: '1px solid #e9ecef'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            color: '#666',
                            marginBottom: '8px'
                        }}>
                            Email Address
                        </h3>
                        <p style={{
                            fontSize: '18px',
                            fontWeight: 'bold',
                            color: '#333'
                        }}>
                            {user.email}
                        </p>
                    </div>
                    <div style={{
                        padding: '20px',
                        background: '#f8f9fa',
                        borderRadius: '12px',
                        border: '1px solid #e9ecef'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            color: '#666',
                            marginBottom: '8px'
                        }}>
                            Account Status
                        </h3>
                        <p style={{
                            fontSize: '18px',
                            fontWeight: 'bold',
                            color: '#28a745'
                        }}>
                            Active
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div style={{
                background: 'white',
                borderRadius: '20px',
                padding: '30px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
                <h2 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: '20px'
                }}>
                    Quick Actions
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px'
                }}>
                    <button style={{
                        padding: '20px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        textAlign: 'center'
                    }}>
                        Update Profile
                    </button>
                    <button style={{
                        padding: '20px',
                        background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        textAlign: 'center'
                    }}>
                        View Reports
                    </button>
                    <button style={{
                        padding: '20px',
                        background: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        textAlign: 'center'
                    }}>
                        Settings
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
