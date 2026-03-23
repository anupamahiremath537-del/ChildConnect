import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabase/client';
import Card from '../components/Card';
import DetailsModal from '../components/DetailsModal';
import { useToast } from '../components/ToastProvider';

const Gallery = () => {
  const [cases, setCases] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [selectedCase, setSelectedCase] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // Optimize for low-end devices - load fewer items at once
  const toast = useToast();

  const fetchCases = useCallback(async () => {
    let query = supabase.from('cases').select('*');

    if (name) {
      query = query.ilike('name', `%${name}%`);
    }
    if (location) {
      query = query.ilike('last_seen_location', `%${location}%`);
    }
    if (status) {
      query = query.eq('status', status);
    }
    if (priority) {
      query = query.eq('priority', priority);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching cases:', error);
    } else {
      setCases(data || []);
      // Reset to page 1 when filters change
      setCurrentPage(1);
    }
  }, [name, location, status, priority]);

  useEffect(() => {
    fetchCases();

    const subscription = supabase
      .channel('public:cases')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cases' }, () => {
        fetchCases();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [fetchCases]);

  const handleDetailsClick = (caseItem) => {
    setSelectedCase(caseItem);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCase(null);
  };

  const handleDelete = async (caseId) => {
    if (window.confirm('Are you sure you want to delete this case?')) {
      const { error } = await supabase.from('cases').delete().eq('id', caseId);
      if (error) {
        toast.push(error.message, { type: 'error' });
      } else {
        toast.push('Case deleted successfully', { type: 'success' });
        fetchCases();
      }
    }
  };

  return (
    <div className="container mx-auto p-4 pt-16 min-h-screen flex flex-col">
      <h1 className="text-4xl font-bold mb-4 contrast-text">Gallery</h1>

      {/* Main content area: Cards */}
      <div className="flex flex-col md:flex-row gap-4 flex-grow">
        <div className="md:w-full">
          {cases.length === 0 ? (
            <p className="contrast-text text-center py-8">No cases found.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cases
                  .filter(Boolean)
                  .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                  .map(caseData => {
                    if (caseData && caseData.id) {
                      return (
                        <Card
                          key={caseData.id}
                          caseItem={caseData}
                          onDetailsClick={handleDetailsClick}
                          onDeleteClick={handleDelete}
                        />
                      );
                    }
                    return null;
                  })}
              </div>
              
              {/* Pagination */}
              {cases.length > itemsPerPage && (
                <div className="mt-6 flex justify-center items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-pink/20 hover:bg-pink/30 text-pink font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed border border-pink/30"
                  >
                    Previous
                  </button>
                  <span className="text-light-pink px-4">
                    Page {currentPage} of {Math.ceil(cases.filter(Boolean).length / itemsPerPage)}
                  </span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(Math.ceil(cases.filter(Boolean).length / itemsPerPage), prev + 1))}
                    disabled={currentPage >= Math.ceil(cases.filter(Boolean).length / itemsPerPage)}
                    className="px-4 py-2 bg-pink/20 hover:bg-pink/30 text-pink font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed border border-pink/30"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Details Modal */}
      <DetailsModal
        caseItem={selectedCase}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Search form */}
      <div className="mt-8 flex justify-center w-full">
        <form className="bg-dark-blue shadow-md rounded px-8 pt-6 pb-8 mb-4 border border-gray-700 w-full md:w-1/2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Search by name..." value={name} onChange={(e) => setName(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
            <input type="text" placeholder="Search by location..." value={location} onChange={(e) => setLocation(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700">
              <option value="">All Status</option>
              <option value="missing">Missing</option>
              <option value="found">Found</option>
              <option value="Pending">Pending</option>
              <option value="Closed">Closed</option>
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700">
              <option value="">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
        </form>
      </div>


    </div>
  );
};

export default Gallery;