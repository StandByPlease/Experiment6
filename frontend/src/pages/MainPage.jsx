import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const MainPage = () => {
  const [user, setUser] = useState(null);
  const [adminMessage, setAdminMessage] = useState('');
  const [rawToken, setRawToken] = useState('');
  const [decodedPayload, setDecodedPayload] = useState(null);
  const [decodedHeader, setDecodedHeader] = useState(null);
  const [apiResponse, setApiResponse] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      // store raw token and decode locally for debug UI
      setRawToken(token);
      try {
        const parts = token.split('.');
        if (parts.length === 3) {
          const header = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
          const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
          setDecodedHeader(header);
          setDecodedPayload(payload);
        }
      } catch (e) {
        console.error('Failed to decode token locally', e);
      }

      try {
        const response = await axios.get('http://localhost:5003/api/user', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data.data || response.data);
      } catch (err) {
        console.error(err);
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  const handleAdminAction = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await axios.get('http://localhost:5003/api/admin', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAdminMessage(response.data.message);
    } catch (err) {
      setAdminMessage('You are not authorized to see this.');
      console.error(err);
    }
  };

  const callUserApi = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get('http://localhost:5003/api/user', { headers: { Authorization: `Bearer ${token}` } });
      setApiResponse(res.data);
    } catch (err) {
      setApiResponse({ error: err.response?.data || err.message });
    }
  };

  const callAdminApi = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get('http://localhost:5003/api/admin', { headers: { Authorization: `Bearer ${token}` } });
      setApiResponse(res.data);
    } catch (err) {
      setApiResponse({ error: err.response?.data || err.message });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="page-center">Loading...</div>
    );
  }

  return (
    <div className="page-center">
      <div className="card">
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h2 className="title">Welcome, {user.role === 'admin' ? 'Admin' : 'User'}!</h2>
          <button onClick={handleLogout} className="btn btn-danger" style={{width:'auto',padding:'8px 12px'}}>Logout</button>
        </div>
        <p className="muted" style={{marginTop:8}}>Your username is: {user.username}</p>
        <div style={{marginTop:12}}>
          <h3 style={{margin:0,fontSize:16}}>JWT Debug</h3>
          <p className="muted" style={{marginTop:6}}>Raw token (stored in localStorage):</p>
          <textarea readOnly value={rawToken} style={{width:'100%',height:80,fontSize:12}} />
          {decodedPayload && (
            <div style={{marginTop:8}}>
              <strong>Decoded payload:</strong>
              <pre style={{whiteSpace:'pre-wrap',background:'#f7fafc',padding:8,borderRadius:6}}>{JSON.stringify(decodedPayload,null,2)}</pre>
            </div>
          )}
        </div>

        <div style={{marginTop:12}}>
          <button onClick={callUserApi} className="btn" style={{marginRight:8}}>Call /api/user</button>
          <button onClick={callAdminApi} className="btn" style={{marginRight:8}}>Call /api/admin</button>
          <button onClick={() => { setApiResponse(null); setAdminMessage(''); }} className="btn">Clear</button>
          {apiResponse && (
            <div style={{marginTop:10}}>
              <strong>API response:</strong>
              <pre style={{whiteSpace:'pre-wrap',background:'#f7fafc',padding:8,borderRadius:6}}>{JSON.stringify(apiResponse,null,2)}</pre>
            </div>
          )}
        </div>
        {user.role === 'admin' && (
          <div style={{marginTop:18,borderTop:'1px solid #eef2f7',paddingTop:14}}>
            <p style={{fontSize:18,fontWeight:600}}>You have elevated access.</p>
            <button onClick={handleAdminAction} className="btn btn-green" style={{marginTop:12}}>Access Admin-Only Area</button>
            {adminMessage && <p className="muted" style={{marginTop:12}}>{adminMessage}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default MainPage;