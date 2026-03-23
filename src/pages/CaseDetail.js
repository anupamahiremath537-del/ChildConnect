import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabase/client';
import { useToast } from '../components/ToastProvider';

const CaseDetail = () => {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const toast = useToast();

  useEffect(() => {
    const fetchCase = async () => {
      const { data, error } = await supabase
        .from('cases')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching case:', error);
      } else {
        setCaseData(data);
        setStatus(data.status);
        setPriority(data.priority || 'medium');
      }
    };

    fetchCase();
  }, [id]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from('cases')
      .update({ status, priority })
      .eq('id', id);

    if (error) {
      toast.push(error.message, { type: 'error' });
    } else {
      toast.push('Status and priority updated.', { type: 'success' });
      // Refresh case data
      const { data } = await supabase
        .from('cases')
        .select('*')
        .eq('id', id)
        .single();
      if (data) {
        setCaseData(data);
      }
    }
  };

  // Generate WhatsApp share messages
  const generateWhatsAppMessage = () => {
    // Constants
    const helplineNumber = '1098'; // Child Helpline
    const websiteLink = window.location.origin;
    
    // Extract clothing description from description if available
    const clothingDescription = caseData.description && caseData.description.includes('wearing') 
      ? caseData.description.split('wearing')[1]?.split('.')[0]?.trim() 
      : (caseData.description || 'Not provided');

    // Return message based on selected language
    if (selectedLanguage === 'kannada') {
      // Kannada Message
      return `🚨 ಕಾಣೆಯಾದ ಮಗು ಕುರಿತು ಮಾಹಿತಿ 🚨
ಹೆಸರು: ${caseData.name || 'Unknown'}
ವಯಸ್ಸು: ${caseData.age || 'N/A'} ವರ್ಷ
ಲಿಂಗ: ${caseData.gender || 'N/A'}
ಕೊನೆಯದಾಗಿ ಕಂಡ ಸ್ಥಳ: ${caseData.last_seen_location || 'N/A'}
ದಿನಾಂಕ: ${caseData.last_seen_date || (caseData.created_at ? new Date(caseData.created_at).toLocaleDateString('en-IN') : 'N/A')}
ಧರಿಸಿದ್ದ ಉಡುಪು: ${clothingDescription}
ಯಾವುದೇ ಮಾಹಿತಿ ಇದ್ದರೆ ದಯವಿಟ್ಟು ಸಂಪರ್ಕಿಸಿ:
👮‍♂️ ಸಹಾಯವಾಣಿ: ${helplineNumber}
📞 ಪೋಷಕರ ಸಂಪರ್ಕ: ${caseData.guardian_contact || 'N/A'}
ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಅಥವಾ ಕಂಡಿರುವ ಮಗುವಿನ ಬಗ್ಗೆ ತಿಳಿಸಲು:
🌐 ${websiteLink}
ನಾವು ಒಟ್ಟಿಗೆ ಸೇರಿ ${caseData.name || 'ಮಗು'} ಅವರನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮನೆಗೆ ತಲುಪಿಸೋಣ 🙏
#ಕಾಣೆಯಾದಮಗು #HelpFind${caseData.name ? ` ${caseData.name}` : ''}`;
    } else {
      // English Message
      return `🚨 MISSING CHILD ALERT 🚨
Name: ${caseData.name || 'Unknown'}
Age: ${caseData.age || 'N/A'} years
Gender: ${caseData.gender || 'N/A'}
Last Seen: ${caseData.last_seen_location || 'N/A'}
Date: ${caseData.last_seen_date || (caseData.created_at ? new Date(caseData.created_at).toLocaleDateString() : 'N/A')}
Wearing: ${clothingDescription}
If you have any information, please contact:
👮‍♂️ Helpline: ${helplineNumber}
📞 Parent Contact: ${caseData.guardian_contact || 'N/A'}
You can view full details or upload sightings at:
🌐 ${websiteLink}
Let's unite and bring ${caseData.name || 'this child'} home safely. 🙏
#MissingChild #HelpFind${caseData.name ? ` ${caseData.name}` : ''}`;
    }
  };

  const handleWhatsAppShare = () => {
    const message = generateWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    
    // Open in new tab/window
    window.open(whatsappUrl, '_blank', 'width=600,height=700');
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this case? This action cannot be undone.')) {
      const { error } = await supabase
        .from('cases')
        .delete()
        .eq('id', id);

      if (error) {
        toast.push(error.message, { type: 'error' });
      } else {
        toast.push('Case deleted successfully.', { type: 'success' });
        // Redirect to the gallery or another appropriate page
        window.location.href = '/gallery';
      }
    }
  };

  if (!caseData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4 pt-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-4xl font-bold contrast-text">Case Details</h1>
          </div>
          {/* Language Selection and WhatsApp Share */}
          <div className="bg-dark-blue border border-accent/30 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label className="text-accent/70 text-sm font-medium">Select Language:</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedLanguage('english')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedLanguage === 'english'
                      ? 'bg-accent/30 text-white border border-accent/50'
                      : 'bg-white/5 text-accent/60 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setSelectedLanguage('kannada')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedLanguage === 'kannada'
                      ? 'bg-accent/30 text-white border border-accent/50'
                      : 'bg-white/5 text-accent/60 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  ಕನ್ನಡ
                </button>
              </div>
            </div>
            <button
              onClick={handleWhatsAppShare}
              className="bg-green-600/20 hover:bg-green-600/30 text-green-300 font-semibold py-2 px-6 rounded-lg transition-colors duration-200 border border-green-500/50 hover:border-green-500/70 flex items-center gap-2"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-5 h-5"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fillRule="evenodd" clipRule="evenodd"/>
              </svg>
              Share on WhatsApp ({selectedLanguage === 'english' ? 'English' : 'ಕನ್ನಡ'})
            </button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-start md:gap-8">
          <div>
            <img 
              src={caseData.photo_url} 
              alt={caseData.name} 
              className="w-full h-auto object-cover rounded-lg" 
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="text-gray-custom">
            <p><strong>Name:</strong> {caseData.name}</p> {/* Added name here */}
            <p><strong>Age:</strong> {caseData.age}</p>
            <p><strong>Gender:</strong> {caseData.gender}</p>
            <p><strong>Last Seen Location:</strong> {caseData.last_seen_location}</p>
            <p><strong>Last Seen Date:</strong> {caseData.last_seen_date}</p>
            <p><strong>Description:</strong> {caseData.description}</p>
            <p><strong>Guardian Contact:</strong> {caseData.guardian_contact}</p>
            <p><strong>Status:</strong> {caseData.status}</p>
            <p><strong>Priority:</strong> 
              <span className={`ml-2 px-2 py-1 rounded text-xs font-bold ${
                caseData.priority === 'high' ? 'bg-red-600/30 text-red-300' :
                caseData.priority === 'medium' ? 'bg-yellow-600/30 text-yellow-300' :
                'bg-green-600/30 text-green-300'
              }`}>
                {caseData.priority ? caseData.priority.charAt(0).toUpperCase() + caseData.priority.slice(1) : 'Medium'}
              </span>
            </p>
            <form onSubmit={handleStatusUpdate} className="mt-4 bg-dark-blue p-4 rounded-lg shadow-lg space-y-3">
              <div>
                <label className="block text-accent text-sm font-bold mb-2">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                  <option value="missing">Missing</option>
                  <option value="found">Found</option>
                  <option value="Pending">Pending</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div>
                <label className="block text-accent text-sm font-bold mb-2">Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
              <button type="submit" className="bg-accent text-dark-blue font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:bg-accent w-full">Update Status & Priority</button>
              <button onClick={handleDelete} type="button" className="bg-red-500 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:bg-red-700 w-full">Delete Case</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetail;