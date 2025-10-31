import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const response = await axios.post('http://localhost:5003/api/auth/register', {
        username,
        password,
      });
      setSuccess('Registration successful! You can now log in.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed. User might already exist.';
      setError(errorMsg);
      console.error('Registration error:', err.response?.data || err);
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2 className="title">Register</h2>
        <form className="form" onSubmit={handleRegister}>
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
            <label htmlFor="password" className="label">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
          <div>
            <button type="submit" className="btn btn-primary">Register</button>
          </div>
        </form>
        <div className="small-center">
          <Link to="/login" className="link">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;