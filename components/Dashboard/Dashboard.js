import React, { useState } from 'react';
import Link from 'next/link';
import SectionTitle from '../SectionTitle/SectionTitle';

const Dashboard = ({ hclass }) => {
    const [activeTab, setActiveTab] = useState('overview');

    // Sample data for demonstration
    const vitalsData = [
        { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', icon: 'flaticon-blood-pressure', color: '#4CAF50' },
        { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', icon: 'flaticon-heart-rate', color: '#2196F3' },
        { label: 'Temperature', value: '98.6', unit: '°F', status: 'normal', icon: 'flaticon-temperature', color: '#FF9800' },
        { label: 'Weight', value: '70', unit: 'kg', status: 'normal', icon: 'flaticon-weight', color: '#9C27B0' }
    ];

    const summaryStats = [
        { label: 'Total Reports', value: '24', icon: 'flaticon-medical-report', color: '#2196F3', description: 'All medical reports' },
        { label: 'Pending Reviews', value: '3', icon: 'flaticon-pending', color: '#FF9800', description: 'Awaiting review' },
        { label: 'Normal Results', value: '18', icon: 'flaticon-normal', color: '#4CAF50', description: 'Healthy results' },
        { label: 'Flagged Results', value: '3', icon: 'flaticon-flag', color: '#F44336', description: 'Need attention' }
    ];

    const recentReports = [
        { id: 1, name: 'Blood Test', date: '2024-01-15', type: 'Laboratory', status: 'Completed', priority: 'normal' },
        { id: 2, name: 'X-Ray Chest', date: '2024-01-12', type: 'Radiology', status: 'Under Review', priority: 'high' },
        { id: 3, name: 'ECG Report', date: '2024-01-10', type: 'Cardiology', status: 'Completed', priority: 'normal' },
        { id: 4, name: 'MRI Scan', date: '2024-01-08', type: 'Radiology', status: 'Completed', priority: 'urgent' }
    ];

    const quickActions = [
        { title: 'Upload Report', icon: 'flaticon-upload', color: '#2196F3', description: 'Upload new medical reports', link: '#upload' },
        { title: 'Add Vitals', icon: 'flaticon-heart-rate', color: '#4CAF50', description: 'Record vital signs', link: '#vitals' },
        { title: 'View Timeline', icon: 'flaticon-calendar', color: '#FF9800', description: 'Health history timeline', link: '#timeline' },
        { title: 'Contact Doctor', icon: 'flaticon-chat', color: '#9C27B0', description: 'Get medical consultation', link: '#contact' }
    ];

    const navigationTabs = [
        { id: 'overview', label: 'Overview', icon: 'flaticon-dashboard' },
        { id: 'vitals', label: 'Vitals', icon: 'flaticon-heart-rate' },
        { id: 'reports', label: 'Reports', icon: 'flaticon-medical-report' },
        { id: 'timeline', label: 'Timeline', icon: 'flaticon-calendar' }
    ];

    const renderTabContent = () => {
        switch(activeTab) {
            case 'overview':
                return (
                    <>
                        {/* Quick Actions */}
                        <div className="row mb-5">
                            <div className="col-12">
                                <h3 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>Quick Actions</h3>
                                <div className="row">
                                    {quickActions.map((action, index) => (
                                        <div className="col-lg-3 col-md-6 col-12 mb-4" key={index}>
                                            <div className="service_card" style={{ 
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                                border: '1px solid #e9ecef'
                                            }}>
                                                <div className="icon">
                                                    <i className={action.icon} style={{ color: action.color }}></i>
                                                </div>
                                                <div className="content">
                                                    <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{action.title}</h3>
                                                    <p style={{ color: '#6c757d', fontSize: '14px', margin: 0 }}>{action.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Health Summary Statistics */}
                        <div className="row mb-5">
                            <div className="col-12">
                                <h3 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>Health Summary</h3>
                                <div className="row">
                                    {summaryStats.map((stat, index) => (
                                        <div className="col-lg-3 col-md-6 col-12 mb-4" key={index}>
                                            <div className="service_card" style={{ 
                                                backgroundColor: `${stat.color}10`,
                                                border: `2px solid ${stat.color}30`
                                            }}>
                                                <div className="icon">
                                                    <i className={stat.icon} style={{ color: stat.color }}></i>
                                                </div>
                                                <div className="content">
                                                    <h2 style={{ fontSize: '32px', color: stat.color, marginBottom: '5px' }}>{stat.value}</h2>
                                                    <h3 style={{ fontSize: '16px', marginBottom: '5px' }}>{stat.label}</h3>
                                                    <p style={{ color: '#6c757d', fontSize: '12px', margin: 0 }}>{stat.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                );
            case 'vitals':
                return (
                    <div className="row">
                        <div className="col-12">
                            <h3 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>Current Vitals</h3>
                            <div className="row">
                                {vitalsData.map((vital, index) => (
                                    <div className="col-lg-3 col-md-6 col-12 mb-4" key={index}>
                                        <div className="service_card" style={{ 
                                            backgroundColor: `${vital.color}10`,
                                            border: `2px solid ${vital.color}30`
                                        }}>
                                            <div className="icon">
                                                <i className={vital.icon} style={{ color: vital.color }}></i>
                                            </div>
                                            <div className="content">
                                                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{vital.label}</h3>
                                                <h2 style={{ fontSize: '28px', color: vital.color, marginBottom: '5px' }}>
                                                    {vital.value} <span style={{ fontSize: '14px' }}>{vital.unit}</span>
                                                </h2>
                                                <span className={`badge ${vital.status === 'normal' ? 'bg-success' : 'bg-warning'}`}>
                                                    {vital.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case 'reports':
                return (
                    <div className="row">
                        <div className="col-12">
                            <h3 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>Recent Reports</h3>
                            <div className="table-responsive">
                                <table className="table table-hover" style={{ backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden' }}>
                                    <thead style={{ backgroundColor: '#f8f9fa' }}>
                                        <tr>
                                            <th style={{ border: 'none', padding: '15px' }}>
                                                <i className="flaticon-medical-report me-2" style={{ color: '#2196F3' }}></i>
                                                Report Name
                                            </th>
                                            <th style={{ border: 'none', padding: '15px' }}>
                                                <i className="flaticon-calendar me-2" style={{ color: '#4CAF50' }}></i>
                                                Date
                                            </th>
                                            <th style={{ border: 'none', padding: '15px' }}>
                                                <i className="flaticon-category me-2" style={{ color: '#FF9800' }}></i>
                                                Type
                                            </th>
                                            <th style={{ border: 'none', padding: '15px' }}>
                                                <i className="flaticon-status me-2" style={{ color: '#9C27B0' }}></i>
                                                Status
                                            </th>
                                            <th style={{ border: 'none', padding: '15px' }}>
                                                <i className="flaticon-action me-2" style={{ color: '#F44336' }}></i>
                                                Priority
                                            </th>
                                            <th style={{ border: 'none', padding: '15px' }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentReports.map(report => (
                                            <tr key={report.id} style={{ borderBottom: '1px solid #f1f1f1' }}>
                                                <td style={{ padding: '15px', border: 'none' }}>{report.name}</td>
                                                <td style={{ padding: '15px', border: 'none' }}>{report.date}</td>
                                                <td style={{ padding: '15px', border: 'none' }}>{report.type}</td>
                                                <td style={{ padding: '15px', border: 'none' }}>
                                                    <span className={`badge ${report.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                                                        {report.status}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '15px', border: 'none' }}>
                                                    <span className={`badge ${
                                                        report.priority === 'urgent' ? 'bg-danger' : 
                                                        report.priority === 'high' ? 'bg-warning' : 'bg-secondary'
                                                    }`}>
                                                        {report.priority}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '15px', border: 'none' }}>
                                                    <button className="btn btn-sm btn-primary">View</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case 'timeline':
                return (
                    <div className="row">
                        <div className="col-12">
                            <h3 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>Health Timeline</h3>
                            <div className="timeline-container" style={{ padding: '20px', backgroundColor: 'white', borderRadius: '10px' }}>
                                <p style={{ textAlign: 'center', color: '#6c757d', fontSize: '16px' }}>
                                    Timeline view will be implemented here
                                </p>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section className={`${hclass} section-padding`}>
            <div className="container">
                <div className="wrapper">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 col-12">
                            <SectionTitle title={"Health Dashboard"} subtitle={"Your Complete Health Overview"} />
                        </div>
                    </div>
                    
                    {/* Dashboard Header */}
                    <div style={{ 
                      padding: '30px', 
                      backgroundColor: '#f8f9fa', 
                      minHeight: '100vh',
                      fontFamily: 'Arial, sans-serif'
                    }}>
                      {/* Dashboard Header */}
                      <div style={{ 
                        marginBottom: '40px',
                        textAlign: 'center'
                      }}>
                        <h1 style={{ 
                          fontSize: '2.5rem', 
                          color: '#2c3e50', 
                          marginBottom: '10px',
                          fontWeight: '700'
                        }}>
                          Health Dashboard
                        </h1>
                        <p style={{ 
                          fontSize: '1.1rem', 
                          color: '#7f8c8d',
                          margin: '0'
                        }}>
                          Apki health ki complete monitoring aur management
                        </p>
                      </div>
                    
                      {/* Navigation Tabs */}
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        marginBottom: '40px',
                        borderBottom: '2px solid #ecf0f1'
                      }}>
                        {navigationTabs.map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                              padding: '15px 30px',
                              margin: '0 5px',
                              border: 'none',
                              backgroundColor: activeTab === tab.id ? '#3498db' : 'transparent',
                              color: activeTab === tab.id ? 'white' : '#7f8c8d',
                              borderRadius: '8px 8px 0 0',
                              cursor: 'pointer',
                              fontSize: '1rem',
                              fontWeight: '600',
                              transition: 'all 0.3s ease',
                              borderBottom: activeTab === tab.id ? '3px solid #2980b9' : '3px solid transparent'
                            }}
                          >
                            {tab.icon} {tab.label}
                          </button>
                        ))}
                      </div>
                    
                      {/* Tab Content */}
                      <div style={{ 
                        backgroundColor: 'white',
                        borderRadius: '12px',
                        padding: '30px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        minHeight: '500px'
                      }}>
                        {renderTabContent()}
                      </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Dashboard;