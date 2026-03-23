import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase/client';

const SuccessStories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSuccessStories();
  }, []);

  const fetchSuccessStories = async () => {
    try {
      // Fetch resolved cases (found, matched, closed)
      const { data, error } = await supabase
        .from('cases')
        .select('*')
        .in('status', ['found', 'Matched', 'Closed'])
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        console.error('Error fetching success stories:', error);
      } else {
        setStories(data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateDaysToResolve = (createdAt, updatedAt) => {
    const created = new Date(createdAt);
    const resolved = updatedAt ? new Date(updatedAt) : new Date();
    return Math.floor((resolved - created) / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'found':
        return 'bg-green-500/30 text-green-300 border-green-500/50';
      case 'Matched':
        return 'bg-blue-500/30 text-blue-300 border-blue-500/50';
      case 'Closed':
        return 'bg-purple-500/30 text-purple-300 border-purple-500/50';
      default:
        return 'bg-gray-500/30 text-gray-300 border-gray-500/50';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4 pt-16 min-h-screen flex items-center justify-center">
        <p className="text-light-pink text-xl">Loading success stories...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 pt-16 min-h-screen">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 contrast-text">Success Stories</h1>
        <p className="text-2xl text-light-pink mb-4">Celebrating Every Child Brought Home</p>
        <div className="flex justify-center items-center gap-8 mt-8">
          <div className="bg-dark-blue border border-pink/30 rounded-lg p-6">
            <p className="text-4xl font-bold text-green-400">{stories.length}</p>
            <p className="text-light-pink">Resolved Cases</p>
          </div>
          <div className="bg-dark-blue border border-pink/30 rounded-lg p-6">
            <p className="text-4xl font-bold text-peach">
              {stories.length > 0 
                ? Math.round(stories.reduce((sum, s) => sum + calculateDaysToResolve(s.created_at, s.updated_at), 0) / stories.length)
                : 0
              }
            </p>
            <p className="text-light-pink">Avg Days to Resolve</p>
          </div>
        </div>
      </div>

      {/* Recognition Wall */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-pink text-center">🏆 Recognition Wall</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.slice(0, 6).map((story) => {
            const daysToResolve = calculateDaysToResolve(story.created_at, story.updated_at);
            return (
              <div
                key={story.id}
                className="bg-gradient-to-br from-dark-blue to-gray-800 border-2 border-pink/30 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-pink/60 transition-all transform hover:scale-105"
              >
                {story.photo_url && (
                  <div className="h-48 overflow-hidden">
                      <img
                        src={story.photo_url}
                        alt={story.name || 'Success Story'}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-pink">
                      {story.name || 'Name Protected'}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(story.status)}`}>
                      {story.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-light-pink mb-4">
                    {story.age && (
                      <p><span className="font-semibold text-pink">Age:</span> {story.age} years</p>
                    )}
                    {story.gender && (
                      <p><span className="font-semibold text-pink">Gender:</span> {story.gender}</p>
                    )}
                    {story.last_seen_location && (
                      <p className="truncate">
                        <span className="font-semibold text-pink">Location:</span> {story.last_seen_location}
                      </p>
                    )}
                    <p>
                      <span className="font-semibold text-pink">Resolved in:</span>{' '}
                      <span className="text-green-400 font-bold">{daysToResolve} days</span>
                    </p>
                  </div>

                  {story.description && (
                    <p className="text-xs text-light-pink/70 italic line-clamp-2">
                      {story.description}
                    </p>
                  )}

                  <div className="mt-4 pt-4 border-t border-pink/20">
                    <p className="text-xs text-light-pink/60">
                      Found on: {new Date(story.updated_at || story.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Impact Stories */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-pink text-center">💚 Impact Stories</h2>
        <div className="space-y-6">
          {stories.slice(6, 12).map((story) => {
            const daysToResolve = calculateDaysToResolve(story.created_at, story.updated_at);
            return (
              <div
                key={story.id}
                className="bg-dark-blue border border-pink/30 rounded-lg p-6 hover:border-pink/60 transition-all"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  {story.photo_url && (
                    <div className="flex-shrink-0">
                      <img
                        src={story.photo_url}
                        alt={story.name}
                        className="w-32 h-32 rounded-lg object-cover border-2 border-pink/50"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-pink">{story.name || 'Name Protected'}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(story.status)}`}>
                        Resolved in {daysToResolve} days
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-light-pink mb-3">
                      {story.age && <p><span className="font-semibold text-pink">Age:</span> {story.age}</p>}
                      {story.gender && <p><span className="font-semibold text-pink">Gender:</span> {story.gender}</p>}
                      {story.last_seen_location && (
                        <p><span className="font-semibold text-pink">Location:</span> {story.last_seen_location}</p>
                      )}
                      <p>
                        <span className="font-semibold text-pink">Date Resolved:</span>{' '}
                        {new Date(story.updated_at || story.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    {story.description && (
                      <p className="text-light-pink text-sm">{story.description}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-pink text-center">💬 Testimonials</h2>
        <div className="bg-gradient-to-br from-pink/10 to-peach/10 border-2 border-pink/30 rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-dark-blue rounded-lg p-6 border border-pink/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-pink/20 flex items-center justify-center text-2xl">
                  👨‍👩‍👧
                </div>
                <div>
                  <p className="font-bold text-pink">Family Testimonial</p>
                  <p className="text-xs text-light-pink/70">Anonymous Guardian</p>
                </div>
              </div>
              <p className="text-light-pink italic">
                "We are eternally grateful to this platform and the community that helped us find our child. 
                The quick response and support we received gave us hope when we needed it most."
              </p>
            </div>

            <div className="bg-dark-blue rounded-lg p-6 border border-pink/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-pink/20 flex items-center justify-center text-2xl">
                  👮
                </div>
                <div>
                  <p className="font-bold text-pink">Law Enforcement</p>
                  <p className="text-xs text-light-pink/70">Bagalkot District Police</p>
                </div>
              </div>
              <p className="text-light-pink italic">
                "This platform has been instrumental in coordinating efforts between authorities and the community. 
                The real-time updates and comprehensive case information help us respond faster."
              </p>
            </div>

            <div className="bg-dark-blue rounded-lg p-6 border border-pink/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-pink/20 flex items-center justify-center text-2xl">
                  🤝
                </div>
                <div>
                  <p className="font-bold text-pink">Community Volunteer</p>
                  <p className="text-xs text-light-pink/70">Local Community Member</p>
                </div>
              </div>
              <p className="text-light-pink italic">
                "Being part of this network means we can make a real difference. Every successful case 
                reminds us why we volunteer our time to help families in need."
              </p>
            </div>

            <div className="bg-dark-blue rounded-lg p-6 border border-pink/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-pink/20 flex items-center justify-center text-2xl">
                  👶
                </div>
                <div>
                  <p className="font-bold text-pink">Child Advocate</p>
                  <p className="text-xs text-light-pink/70">Child Welfare Organization</p>
                </div>
              </div>
              <p className="text-light-pink italic">
                "The transparency and efficiency of this system helps ensure no child falls through the cracks. 
                We've seen remarkable improvements in response times and resolution rates."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-dark-blue border border-pink/30 rounded-xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-pink text-center">📊 Our Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold text-green-400 mb-2">{stories.length}</p>
            <p className="text-light-pink">Cases Resolved</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-peach mb-2">
              {stories.length > 0 
                ? Math.round((stories.filter(s => calculateDaysToResolve(s.created_at, s.updated_at) <= 7).length / stories.length) * 100)
                : 0
              }%
            </p>
            <p className="text-light-pink">Resolved in 7 Days</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-400 mb-2">
              {stories.length > 0 
                ? Math.round((stories.filter(s => calculateDaysToResolve(s.created_at, s.updated_at) <= 30).length / stories.length) * 100)
                : 0
              }%
            </p>
            <p className="text-light-pink">Resolved in 30 Days</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-pink mb-2">
              {stories.filter(s => s.status === 'found').length}
            </p>
            <p className="text-light-pink">Children Found</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;

