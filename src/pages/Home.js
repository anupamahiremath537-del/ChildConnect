import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase/client';

const Home = () => {
  const [recentCases, setRecentCases] = useState([]);
  const [stats, setStats] = useState({ total: 0, resolved: 0 });
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    const fetchRecentCases = async () => {
      const { data, error } = await supabase
        .from('cases')
        .select('id, name, age, gender, last_seen_location, status') // Select only necessary fields
        .eq('status', 'missing')
        .order('created_at', { ascending: false })
        .limit(3);

      if (error) {
        console.error('Error fetching recent cases:', error);
      } else {
        console.log('Fetched recent cases:', data); // Add this line
        setRecentCases(data);
      }
    };

    const fetchStats = async () => {
      const { data, error } = await supabase.from('cases').select('id, status');
      if (error) {
        console.error('Error fetching stats:', error);
      } else {
        const total = data.length;
        const resolved = data.filter(c => c.status === 'Matched' || c.status === 'Closed').length;
        setStats({ total, resolved });
      }
    };

    fetchRecentCases();
    fetchStats();

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="container mx-auto p-4 pt-24">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 contrast-text">Help Us Find Missing Children</h1>
        <p className="text-xl mb-8 text-gray-custom">Every child deserves to be safe. Together, we can make a difference.</p>
        {!session && (
          <Link to="/login" className="bg-accent text-dark-blue font-bold py-3 px-6 rounded-full hover:bg-accent mr-4">Login / Sign Up</Link>
        )}
        <Link to="/report-missing" className="bg-accent text-dark-blue font-bold py-3 px-6 rounded-full hover:bg-accent">Report a Missing Child</Link>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-4 contrast-text">Recent Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentCases.map(caseData => (
            <div key={caseData.id} className="bg-dark-surface/50 rounded-lg p-4 border border-dark-muted text-sm">
              <h3 className="font-bold text-accent mb-1">{caseData.name}</h3>
              <p className="text-gray-custom">Age: {caseData.age || 'N/A'}</p>
              <p className="text-gray-custom">Gender: {caseData.gender || 'N/A'}</p>
              <p className="text-gray-custom">Last Seen: {caseData.last_seen_location || 'N/A'}</p>
              <p className="text-gray-custom">Status: {caseData.status || 'N/A'}</p>
              <Link to={`/case/${caseData.id}`} className="text-blue-500 hover:underline mt-2 block">View Details</Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/gallery" className="text-blue-500 hover:underline">View All Cases &rarr;</Link>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-4 text-center contrast-text">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Step 1: Report */}
          <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <div className="text-accent text-6xl mb-4 font-bold">1</div>
            <div className="text-accent text-5xl mb-4">{/* SVG Placeholder for Report */}</div>
            <h3 className="text-2xl font-bold contrast-text mb-2">Report</h3>
            <p className="text-gray-custom">Submit a detailed report of a missing child through our secure form.</p>
          </div>

          {/* Step 2: Alert */}
          <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <div className="text-accent text-6xl mb-4 font-bold">2</div>
            <div className="text-accent text-5xl mb-4">{/* SVG Placeholder for Alert */}</div>
            <h3 className="text-2xl font-bold contrast-text mb-2">Alert</h3>
            <p className="text-gray-custom">We instantly alert our network of volunteers and community members.</p>
          </div>

          {/* Step 3: Reunite */}
          <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <div className="text-accent text-6xl mb-4 font-bold">3</div>
            <div className="text-accent text-5xl mb-4">{/* SVG Placeholder for Reunite */}</div>
            <h3 className="text-2xl font-bold contrast-text mb-2">Reunite</h3>
            <p className="text-gray-custom">With everyone's help, we work to bring every child back home safely.</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4 contrast-text">Our Impact</h2>
        <div className="flex justify-center space-x-8">
          <div className="bg-dark-blue shadow-lg rounded-lg p-6">
            <p className="text-4xl font-bold text-accent">{stats.total}</p>
            <p className="text-gray-custom">Total Cases</p>
          </div>
          <div className="bg-dark-blue shadow-lg rounded-lg p-6">
            <p className="text-4xl font-bold text-accent">{stats.resolved}</p>
            <p className="text-gray-custom">Resolved Cases</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;