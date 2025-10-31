import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5003/api/auth/login', {
        username,
        password,
      });
      localStorage.setItem('token', response.data.token);
      navigate('/main');
    } catch (err) {
      setError('Invalid credentials');
      console.error(err);
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2 className="title">Login</h2>
        <form className="form" onSubmit={handleLogin}>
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
          <div>
            <button type="submit" className="btn btn-primary">Login</button>
          </div>
        </form>
        <div className="small-center">
          <Link to="/register" className="link">Don't have an account? Register</Link>
        </div>
        <div className="small-center">
          <Link to="/forgot-password" className="link">Forgot Password?</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;