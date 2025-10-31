import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ForgotPasswordPage = () => {
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post('http://localhost:5003/api/auth/forgot-password', {
        username,
        newPassword,
      });
      setSuccess('Password has been reset successfully.');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to reset password. User may not exist.';
      setError(errorMsg);
      console.error('Password reset error:', err.response?.data || err);
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2 className="title">Forgot Password</h2>
        <form className="form" onSubmit={handleResetPassword}>
          <div className="form-group">
            <label htmlFor="username" className="label">Email</label>
            <input
              id="username"
              name="username"
              type="email"
              required
              className="input"
              placeholder="your.email@example.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="newPassword" className="label">New Password</label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              required
              className="input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
          <div>
            <button type="submit" className="btn btn-primary">Reset Password</button>
          </div>
        </form>
        <div className="small-center">
          <Link to="/login" className="link">Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;