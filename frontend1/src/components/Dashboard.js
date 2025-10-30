import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import '../App.css';

function Dashboard() {
  const [stats, setStats] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/dashboard/stats');
        setStats(response.data);
      } catch (err) {
        setError('Failed to load dashboard data');
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard</h2>
        {error && <p className="error">{error}</p>}
        {stats.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#f5c518" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>Loading data...</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
