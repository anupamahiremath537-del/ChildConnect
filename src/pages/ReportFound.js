import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase/client';
import { useToast } from '../components/ToastProvider';
import { validateFoundReport } from '../utils/validation';

const ReportFound = () => {
  const [photo, setPhoto] = useState(null);
  const [currentLocation, setCurrentLocation] = useState('');
  const [description, setDescription] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [missingChildren, setMissingChildren] = useState([]);
  const [selectedMissingChildId, setSelectedMissingChildId] = useState('');
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const navigate = useNavigate();
  const toast = useToast();

  // Check authentication status
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setAuthLoading(false);

      // If not authenticated, redirect to login with return path
      if (!session) {
        navigate('/login?redirect=/report-found&message=Please login to submit a found child report');
      }
    };

    checkAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session && !authLoading) {
        navigate('/login?redirect=/report-found&message=Please login to submit a found child report');
      }
    });

    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // Fetch missing children from database
  useEffect(() => {
    const fetchMissingChildren = async () => {
      const { data, error } = await supabase
        .from('cases')
        .select('id, name, age, gender, last_seen_location, last_seen_date')
        .in('status', ['missing', 'Pending'])
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching missing children:', error);
      } else {
        setMissingChildren(data || []);
      }
    };

    fetchMissingChildren();
  }, []);

  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check authentication before submission
    const { data: { session: currentSession } } = await supabase.auth.getSession();
    if (!currentSession) {
      toast.push('Please login to submit a found child report.', { type: 'error' });
      navigate('/login?redirect=/report-found&message=Please login to submit a found child report');
      return;
    }

    setLoading(true);

    const validationErrors = validateFoundReport({
      photo,
      currentLocation,
      description,
      reporterContact,
    });
    setFormErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      setLoading(false);
      return;
    }

    try {
      let publicUrl = null;
      if (photo) {
        const safeName = photo.name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-_.]/g, '');
        const fileName = `${Date.now()}-${safeName}`;
        try {
          const { error: uploadError } = await supabase.storage
            .from('case-photos')
            .upload(fileName, photo, { cacheControl: '3600', upsert: false, contentType: photo.type });

          if (uploadError) {
            console.error('Storage upload error', uploadError);
            toast.push('Upload failed: ' + (uploadError.message || JSON.stringify(uploadError)), { type: 'error' });
            setLoading(false);
            return;
          }

          const { data } = supabase.storage.from('case-photos').getPublicUrl(fileName);
          publicUrl = data.publicUrl;
        } catch (err) {
          console.error('Unexpected upload error', err);
          toast.push('Unexpected upload error: ' + (err?.message || String(err)), { type: 'error' });
          setLoading(false);
          return;
        }
      }

      // If a missing child is selected, update their existing case
      const userId = currentSession.user.id;
      if (selectedMissingChildId) {
        const { error: updateError } = await supabase
          .from('cases')
          .update({
            photo_url: publicUrl,
            last_seen_location: currentLocation,
            description,
            guardian_contact: reporterContact,
            status: 'found',
            user_id: userId,
          })
          .eq('id', selectedMissingChildId);

        if (updateError) {
          toast.push(updateError.message, { type: 'error' });
          setLoading(false);
          return;
        } else {
          toast.push('Found child report submitted successfully! Case updated.', { type: 'success' });
          navigate('/gallery');
        }
      } else {
        // If no missing child selected, create a new found case
        const { error: insertError } = await supabase.from('cases').insert([
          {
            user_id: userId,
            photo_url: publicUrl,
            last_seen_location: currentLocation,
            description,
            guardian_contact: reporterContact,
            status: 'found',
          },
        ]);

        if (insertError) {
          toast.push(insertError.message, { type: 'error' });
          setLoading(false);
          return;
        } else {
          toast.push('Found child report submitted successfully!', { type: 'success' });
          navigate('/gallery');
        }
      }
    } catch (error) {
      toast.push('Error: ' + error.message, { type: 'error' });
      setLoading(false);
    }
  };

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen p-4 pt-16 overflow-y-auto flex items-center justify-center">
        <p className="text-accent text-xl">Loading...</p>
      </div>
    );
  }

  // If not authenticated, show message (will redirect)
  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen p-4 pt-16 overflow-y-auto">
      <div className="mx-auto w-full max-w-lg shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4 border border-gray-700">
        <h1 className="text-4xl font-bold mb-4 text-accent text-center">Report a Found Child</h1>
        <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-accent text-sm font-bold mb-2">
            Select Missing Child (Optional)
            <span className="text-xs font-normal text-accent/70 ml-2">
              - Select if reporting an existing missing child as found
            </span>
          </label>
          <select
            value={selectedMissingChildId}
            onChange={(e) => setSelectedMissingChildId(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline glowing-border-input bg-white"
          >
            <option value="">-- Select a missing child (or leave blank for new found report) --</option>
            {missingChildren.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name} {child.age ? `(Age: ${child.age})` : ''} {child.gender ? `- ${child.gender}` : ''} 
                {child.last_seen_location ? ` - Last seen: ${child.last_seen_location}` : ''}
              </option>
            ))}
          </select>
          {selectedMissingChildId && (
            <div className="mt-2 p-3 bg-accent/10 border border-accent/30 rounded text-sm text-accent">
              <p className="font-semibold text-accent">Selected Missing Child:</p>
              {(() => {
                const selected = missingChildren.find(c => c.id === selectedMissingChildId);
                return selected ? (
                  <div className="mt-1">
                    <p><strong>Name:</strong> {selected.name}</p>
                    {selected.age && <p><strong>Age:</strong> {selected.age}</p>}
                    {selected.gender && <p><strong>Gender:</strong> {selected.gender}</p>}
                    {selected.last_seen_location && <p><strong>Last Seen Location:</strong> {selected.last_seen_location}</p>}
                    {selected.last_seen_date && <p><strong>Last Seen Date:</strong> {selected.last_seen_date}</p>}
                  </div>
                ) : null;
              })()}
            </div>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-accent text-sm font-bold mb-2">Photo</label>
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline glowing-border-input" />
          {formErrors.photo && <p className="text-xs text-red-400 mt-1">{formErrors.photo}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-accent text-sm font-bold mb-2">Current Location</label>
          <input type="text" value={currentLocation} onChange={(e) => setCurrentLocation(e.target.value)} required className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline glowing-border-input" />
          {formErrors.currentLocation && <p className="text-xs text-red-400 mt-1">{formErrors.currentLocation}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-accent text-sm font-bold mb-2">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline glowing-border-input" />
          {formErrors.description && <p className="text-xs text-red-400 mt-1">{formErrors.description}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-accent text-sm font-bold mb-2">Your Contact (Optional)</label>
          <input type="text" value={reporterContact} onChange={(e) => setReporterContact(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline glowing-border-input" />
          {formErrors.reporterContact && <p className="text-xs text-red-400 mt-1">{formErrors.reporterContact}</p>}
        </div>
        <button
          className="bg-accent text-dark-blue font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Submitting...' : selectedMissingChildId ? 'Update Missing Child Status to Found' : 'Submit Report'}
        </button>
      </form>
      </div>
    </div>
  );
};

export default ReportFound;