import React, { useState } from 'react';
import './css/SignInPage.css';


const SignInPage = ({ onNavigateHome }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (isSignUp) {
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      console.log('Sign up:', formData);
    } else {
      console.log('Sign in:', { email: formData.email, password: formData.password });
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="nav">
            <div className="logo" onClick={onNavigateHome} style={{ cursor: 'pointer' }}>
              FreelanceHub
            </div>
            <nav className="nav-links">
              <a onClick={onNavigateHome}>Home</a>
              <a href="#categories">Categories</a>
              <a href="#freelancers">Find Freelancers</a>
              <a href="#about">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Sign In Section */}
      <section className="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <div style={{ 
            maxWidth: '480px', 
            margin: '0 auto', 
            background: 'white', 
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.1)'
          }}>
            <h2 style={{ 
              textAlign: 'center', 
              marginBottom: '10px',
              fontSize: '32px',
              color: '#2d3748'
            }}>
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p style={{ 
              textAlign: 'center', 
              color: '#718096', 
              marginBottom: '30px',
              fontSize: '16px'
            }}>
              {isSignUp ? 'Sign up to get started' : 'Sign in to your account'}
            </p>

            <div>
              {isSignUp && (
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px',
                    color: '#2d3748',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '15px',
                      outline: 'none',
                      transition: 'border-color 0.3s',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#4f46e5'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    placeholder="Enter your full name"
                  />
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  color: '#2d3748',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '15px',
                    outline: 'none',
                    transition: 'border-color 0.3s',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4f46e5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Enter your email"
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  color: '#2d3748',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '15px',
                    outline: 'none',
                    transition: 'border-color 0.3s',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#4f46e5'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  placeholder="Enter your password"
                />
              </div>

              {isSignUp && (
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px',
                    color: '#2d3748',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '15px',
                      outline: 'none',
                      transition: 'border-color 0.3s',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#4f46e5'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    placeholder="Confirm your password"
                  />
                </div>
              )}

              {!isSignUp && (
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '20px',
                  fontSize: '14px'
                }}>
                  <label style={{ display: 'flex', alignItems: 'center', color: '#4a5568', cursor: 'pointer' }}>
                    <input type="checkbox" style={{ marginRight: '6px' }} />
                    Remember me
                  </label>
                  <a href="#forgot" style={{ color: '#4f46e5', textDecoration: 'none' }}>
                    Forgot Password?
                  </a>
                </div>
              )}

              <button
                onClick={handleSubmit}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '14px',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginTop: '10px',
                  cursor: 'pointer'
                }}
              >
                {isSignUp ? 'Sign Up' : 'Sign In'}
              </button>
            </div>

            <div style={{ 
              textAlign: 'center', 
              marginTop: '24px',
              paddingTop: '24px',
              borderTop: '1px solid #e2e8f0'
            }}>
              <p style={{ color: '#718096', fontSize: '14px' }}>
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  style={{
                    color: '#4f46e5',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    textDecoration: 'underline'
                  }}
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>

            <div style={{ marginTop: '30px' }}>
              <div style={{ 
                position: 'relative', 
                textAlign: 'center',
                marginBottom: '20px'
              }}>
                <span style={{ 
                  background: 'white', 
                  padding: '0 10px', 
                  color: '#718096',
                  fontSize: '14px',
                  position: 'relative',
                  zIndex: 1
                }}>
                  Or continue with
                </span>
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: '#e2e8f0',
                  zIndex: 0
                }} />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  className="btn-secondary"
                  style={{
                    flex: 1,
                    padding: '12px',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <span style={{ fontSize: '18px' }}>🔍</span>
                  Google
                </button>
                <button
                  className="btn-secondary"
                  style={{
                    flex: 1,
                    padding: '12px',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <span style={{ fontSize: '18px' }}>📘</span>
                  Facebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default SignInPage;