import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && isAuthenticated) {
            router.push('/dashboard');
        }
    }, [isAuthenticated, loading, router]);

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }}>
                <div style={{
                    background: 'white',
                    padding: '40px',
                    borderRadius: '20px',
                    textAlign: 'center'
                }}>
                    <div className="spinner"></div>
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                maxWidth: '800px',
                width: '100%',
                textAlign: 'center',
                color: 'white'
            }}>
                {/* Logo/Brand */}
                <div style={{
                    marginBottom: '40px'
                }}>
                    <h1 style={{
                        fontSize: '48px',
                        fontWeight: 'bold',
                        margin: '0 0 10px 0',
                        textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                    }}>
                        Welcome to Our App
                    </h1>
                    <p style={{
                        fontSize: '20px',
                        margin: 0,
                        opacity: 0.9
                    }}>
                        Your journey starts here
                    </p>
                </div>

                {/* Features */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px',
                    marginBottom: '50px'
                }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.1)',
                        padding: '30px',
                        borderRadius: '15px',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{
                            fontSize: '48px',
                            marginBottom: '15px'
                        }}>
                            
                        </div>
                        <h3 style={{
                            fontSize: '20px',
                            fontWeight: 'bold',
                            margin: '0 0 10px 0'
                        }}>
                            Fast & Secure
                        </h3>
                        <p style={{
                            margin: 0,
                            opacity: 0.8
                        }}>
                            Lightning fast performance with top-notch security
                        </p>
                    </div>

                    <div style={{
                        background: 'rgba(255,255,255,0.1)',
                        padding: '30px',
                        borderRadius: '15px',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{
                            fontSize: '48px',
                            marginBottom: '15px'
                        }}>
                            
                        </div>
                        <h3 style={{
                            fontSize: '20px',
                            fontWeight: 'bold',
                            margin: '0 0 10px 0'
                        }}>
                            Smart Features
                        </h3>
                        <p style={{
                            margin: 0,
                            opacity: 0.8
                        }}>
                            Intelligent features that adapt to your needs
                        </p>
                    </div>

                    <div style={{
                        background: 'rgba(255,255,255,0.1)',
                        padding: '30px',
                        borderRadius: '15px',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{
                            fontSize: '48px',
                            marginBottom: '15px'
                        }}>
                            
                        </div>
                        <h3 style={{
                            fontSize: '20px',
                            fontWeight: 'bold',
                            margin: '0 0 10px 0'
                        }}>
                            Goal Oriented
                        </h3>
                        <p style={{
                            margin: 0,
                            opacity: 0.8
                        }}>
                            Designed to help you achieve your objectives
                        </p>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div style={{
                    display: 'flex',
                    gap: '20px',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                }}>
                    <Link href="/login">
                        <button className="btn-primary">
                            Login
                        </button>
                    </Link>

                    <Link href="/signup">
                        <button className="btn-secondary">
                            Sign Up
                        </button>
                    </Link>
                </div>

                {/* Footer */}
                <div style={{
                    marginTop: '60px',
                    opacity: 0.7
                }}>
                    <p style={{
                        margin: 0,
                        fontSize: '14px'
                    }}>
                         2024 Our App. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
