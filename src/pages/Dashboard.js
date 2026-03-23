import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import { Pie, Line, Bar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement);

const Dashboard = () => {
  const [cases, setCases] = useState([]);
  const [statusData, setStatusData] = useState({});
    const [loading, setLoading] = useState(true);
  const [monthlyData, setMonthlyData] = useState({});
  const [priorityData, setPriorityData] = useState({});
  const [geographicData, setGeographicData] = useState({});
  const [timeToResolution, setTimeToResolution] = useState([]);
  const [successRate, setSuccessRate] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    resolved: 0,
    active: 0,
    avgResolutionTime: 0,
  });

  const ChartSkeleton = () => (
    <div className="h-full w-full flex flex-col gap-3 animate-pulse">
      <div className="h-6 w-1/3 bg-dark-muted/40 rounded" />
      <div className="flex-1 bg-dark-muted/20 rounded" />
    </div>
  );

  useEffect(() => {
    const fetchCases = async () => {
      const { data, error } = await supabase.from('cases').select('*');
      if (error) {
        console.error('Error fetching cases:', error);
      } else {
        try {
        setCases(data);
        processData(data);
      } catch (error) {
        console.error('Error processing data:', error);
      }
      }
      setLoading(false);
    };
    fetchCases();
    const interval = setInterval(fetchCases, 5000);
    return () => clearInterval(interval);
  }, []);

  const processData = (data) => {
    // Status counts
    const statusCounts = data.reduce((acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1;
      return acc;
    }, {});
    setStatusData({
      labels: Object.keys(statusCounts),
      datasets: [{
        data: Object.values(statusCounts),
        backgroundColor: ['#F7A5A5', '#FFDBB6', '#FFF2EF', '#1A2A4F', '#A5F7F7', '#F7A5F7']
      }]
    });

    // Monthly trends
    const monthlyCounts = data.reduce((acc, c) => {
      const month = new Date(c.created_at).toLocaleString('default', { month: 'long' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});
    setMonthlyData({
      labels: Object.keys(monthlyCounts),
      datasets: [{
        label: 'Cases per month',
        data: Object.values(monthlyCounts),
        borderColor: '#F7A5A5',
        fill: false
      }]
    });

    // Priority distribution
    const priorityCounts = data.reduce((acc, c) => {
      const priority = c.priority || 'low';
      acc[priority] = (acc[priority] || 0) + 1;
      return acc;
    }, {});
    setPriorityData({
      labels: Object.keys(priorityCounts).map(p => p.charAt(0).toUpperCase() + p.slice(1)),
      datasets: [{
        label: 'Cases by Priority',
        data: Object.values(priorityCounts),
        backgroundColor: ['#dc2626', '#f59e0b', '#10b981'],
      }]
    });

    // Geographic hotspots (location-based)
    const locationCounts = data
      .filter(c => c.last_seen_location)
      .reduce((acc, c) => {
        const location = c.last_seen_location.split(',')[0].trim(); // Get primary location
        acc[location] = (acc[location] || 0) + 1;
        return acc;
      }, {});
    
    const sortedLocations = Object.entries(locationCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10); // Top 10 hotspots
    
    setGeographicData({
      labels: sortedLocations.map(([loc]) => loc),
      datasets: [{
        label: 'Cases by Location',
        data: sortedLocations.map(([, count]) => count),
        backgroundColor: '#F7A5A5',
      }]
    });

    // Time to resolution and success rate
    const resolvedCases = data.filter(c => 
      c.status === 'found' || c.status === 'Matched' || c.status === 'Closed'
    );
    
    const resolutionTimes = resolvedCases
      .map(c => {
        const created = new Date(c.created_at);
        const resolved = c.updated_at ? new Date(c.updated_at) : new Date();
        const days = Math.floor((resolved - created) / (1000 * 60 * 60 * 24));
        return days;
      })
      .filter(days => days >= 0);

    setTimeToResolution(resolutionTimes);
    
    const totalCases = data.length;
    const resolved = resolvedCases.length;
    const successRatePercent = totalCases > 0 ? ((resolved / totalCases) * 100).toFixed(1) : 0;
    setSuccessRate(parseFloat(successRatePercent));

    const avgResolutionTime = resolutionTimes.length > 0
      ? Math.round(resolutionTimes.reduce((a, b) => a + b, 0) / resolutionTimes.length)
      : 0;

    setStats({
      total: totalCases,
      resolved: resolved,
      active: data.filter(c => c.status === 'missing' || c.status === 'Pending').length,
      avgResolutionTime,
    });
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Age', 'Gender', 'Status', 'Priority', 'Location', 'Created Date', 'Last Seen Date'];
    const rows = cases.map(c => [
      c.id,
      c.name || 'N/A',
      c.age || 'N/A',
      c.gender || 'N/A',
      c.status || 'N/A',
      c.priority || 'low',
      c.last_seen_location || 'N/A',
      new Date(c.created_at).toLocaleDateString(),
      c.last_seen_date || 'N/A',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cases-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const exportToJSON = () => {
    const blob = new Blob([JSON.stringify(cases, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cases-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const exportToPDF = () => {
    if (!jsPDF) return;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    doc.setFontSize(16);
    doc.text('Cases Report', 40, 40);
    doc.setFontSize(10);
    let y = 70;
    const lineHeight = 14;
    cases.slice(0, 120).forEach(c => {
      const line = `#${c.id} ${c.name || 'Unknown'} | ${c.status || 'N/A'} | ${c.priority || 'low'} | ${c.last_seen_location || 'N/A'}`;
      if (y > 760) { doc.addPage(); y = 40; }
      doc.text(line, 40, y);
      y += lineHeight;
    });
    doc.setFontSize(8);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 40, y + 10);
    doc.save(`cases-report-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="container mx-auto p-4 pt-16 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold contrast-text">Analytics Dashboard</h1>
        <div className="flex gap-2 flex-wrap">
          <button onClick={exportToCSV} className="btn-primary">CSV</button>
          <button onClick={exportToJSON} className="btn-primary">JSON</button>
          <button onClick={exportToPDF} className="btn-primary">PDF</button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-dark-blue shadow-lg rounded-lg p-6 border border-pink/30">
          <h3 className="text-sm font-semibold text-light-pink mb-2">Total Cases</h3>
          <p className="text-4xl font-bold text-pink">{stats.total}</p>
        </div>
        <div className="bg-dark-blue shadow-lg rounded-lg p-6 border border-pink/30">
          <h3 className="text-sm font-semibold text-light-pink mb-2">Resolved Cases</h3>
          <p className="text-4xl font-bold text-peach">{stats.resolved}</p>
        </div>
        <div className="bg-dark-blue shadow-lg rounded-lg p-6 border border-pink/30">
          <h3 className="text-sm font-semibold text-light-pink mb-2">Success Rate</h3>
          <p className="text-4xl font-bold text-green-400">{successRate}%</p>
        </div>
        <div className="bg-dark-blue shadow-lg rounded-lg p-6 border border-pink/30">
          <h3 className="text-sm font-semibold text-light-pink mb-2">Avg Resolution Time</h3>
          <p className="text-4xl font-bold text-blue-400">{stats.avgResolutionTime} days</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-dark-blue shadow-lg rounded-lg p-4 border border-pink/30 h-64">
          <h2 className="text-2xl font-bold mb-4 text-pink">Case Status Overview</h2>
          {loading ? <ChartSkeleton /> : statusData.labels && <div className="h-40"><Pie data={statusData} options={{ maintainAspectRatio: false }} /></div>}
        </div>
        <div className="bg-dark-blue shadow-lg rounded-lg p-4 border border-pink/30 h-64">
          <h2 className="text-2xl font-bold mb-4 text-pink">Monthly Trends</h2>
          {loading ? <ChartSkeleton /> : monthlyData.labels && <div className="h-40"><Line data={monthlyData} options={{ maintainAspectRatio: false }} /></div>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-dark-blue shadow-lg rounded-lg p-4 border border-pink/30 h-64">
          <h2 className="text-2xl font-bold mb-4 text-pink">Priority Distribution</h2>
          {loading ? <ChartSkeleton /> : priorityData.labels && priorityData.labels.length > 0 ? (
            <div className="h-40"><Bar data={priorityData} options={{ maintainAspectRatio: false }} /></div>
          ) : (
            <p className="text-light-pink text-center py-8">No priority data available</p>
          )}
        </div>
        <div className="bg-dark-blue shadow-lg rounded-lg p-4 border border-pink/30 h-64">
          <h2 className="text-2xl font-bold mb-4 text-pink">Geographic Hotspots</h2>
          {loading ? <ChartSkeleton /> : geographicData.labels && geographicData.labels.length > 0 ? (
            <div className="h-40"><Bar data={geographicData} options={{ maintainAspectRatio: false }} /></div>
          ) : (
            <p className="text-light-pink text-center py-8">No location data available</p>
          )}
        </div>
      </div>

      {/* Time to Resolution Analysis */}
      <div className="bg-dark-blue shadow-lg rounded-lg p-6 border border-pink/30 mb-6">
        <h2 className="text-2xl font-bold mb-4 text-pink">Resolution Time Analysis</h2>
        {timeToResolution.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-sm text-light-pink mb-2">Fastest Resolution</p>
              <p className="text-3xl font-bold text-green-400">{Math.min(...timeToResolution)} days</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-light-pink mb-2">Average Resolution</p>
              <p className="text-3xl font-bold text-pink">{stats.avgResolutionTime} days</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-light-pink mb-2">Longest Resolution</p>
              <p className="text-3xl font-bold text-red-400">{Math.max(...timeToResolution)} days</p>
            </div>
          </div>
        ) : (
          <p className="text-light-pink text-center py-4">No resolution data available yet</p>
        )}
      </div>

      {/* Priority Queue */}
      <div className="bg-dark-blue shadow-lg rounded-lg p-6 border border-pink/30">
        <h2 className="text-2xl font-bold mb-4 text-pink">High Priority Cases</h2>
        {cases.filter(c => c.priority === 'high' && (c.status === 'missing' || c.status === 'Pending')).length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-pink/30">
                  <th className="p-2 text-pink">Name</th>
                  <th className="p-2 text-pink">Age</th>
                  <th className="p-2 text-pink">Location</th>
                  <th className="p-2 text-pink">Status</th>
                  <th className="p-2 text-pink">Days Missing</th>
                </tr>
              </thead>
              <tbody>
                {cases
                  .filter(c => c.priority === 'high' && (c.status === 'missing' || c.status === 'Pending'))
                  .slice(0, 10)
                  .map(c => {
                    const daysMissing = Math.floor((new Date() - new Date(c.created_at)) / (1000 * 60 * 60 * 24));
                    return (
                      <tr key={c.id} className="border-b border-pink/10 hover:bg-pink/10">
                        <td className="p-2 text-light-pink">{c.name || 'Unknown'}</td>
                        <td className="p-2 text-light-pink">{c.age || 'N/A'}</td>
                        <td className="p-2 text-light-pink">{c.last_seen_location || 'N/A'}</td>
                        <td className="p-2">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            c.status === 'missing' ? 'bg-red-500/30 text-red-300' : 'bg-yellow-500/30 text-yellow-300'
                          }`}>
                            {c.status || 'N/A'}
                          </span>
                        </td>
                        <td className="p-2 text-light-pink">{daysMissing} days</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-light-pink text-center py-4">No high priority cases currently</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;