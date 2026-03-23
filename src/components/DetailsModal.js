import React from 'react';

const DetailsModal = ({ caseItem, isOpen, onClose }) => {
  const [selectedLanguage, setSelectedLanguage] = React.useState('english');

  // Hooks must be called before any conditional returns
  React.useEffect(() => {
    if (isOpen) {
      const handleEscapeKey = (e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleEscapeKey);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  // Early return after hooks
  if (!isOpen || !caseItem) {
    return null;
  }

  const {
    id,
    name,
    age,
    gender,
    photo_url,
    last_seen_location,
    last_seen_date,
    description,
    guardian_contact,
    status,
    priority,
    created_at
  } = caseItem;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Generate WhatsApp share messages
  const generateWhatsAppMessage = () => {
    // Constants
    const helplineNumber = '1098'; // Child Helpline
    const websiteLink = window.location.origin;
    
    // Extract clothing description from description if available
    const clothingDescription = description && description.includes('wearing') 
      ? description.split('wearing')[1]?.split('.')[0]?.trim() 
      : (description || 'Not provided');

    // Return message based on selected language
    if (selectedLanguage === 'kannada') {
      // Kannada Message
      return `🚨 ಕಾಣೆಯಾದ ಮಗು ಕುರಿತು ಮಾಹಿತಿ 🚨

ಹೆಸರು: ${name || 'Unknown'}

ವಯಸ್ಸು: ${age || 'N/A'} ವರ್ಷ

ಲಿಂಗ: ${gender || 'N/A'}

ಕೊನೆಯದಾಗಿ ಕಂಡ ಸ್ಥಳ: ${last_seen_location || 'N/A'}

ದಿನಾಂಕ: ${last_seen_date || (created_at ? new Date(created_at).toLocaleDateString('en-IN') : 'N/A')}

ಧರಿಸಿದ್ದ ಉಡುಪು: ${clothingDescription}

ಯಾವುದೇ ಮಾಹಿತಿ ಇದ್ದರೆ ದಯವಿಟ್ಟು ಸಂಪರ್ಕಿಸಿ:

👮‍♂️ ಸಹಾಯವಾಣಿ: ${helplineNumber}

📞 ಪೋಷಕರ ಸಂಪರ್ಕ: ${guardian_contact || 'N/A'}

ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಅಥವಾ ಕಂಡಿರುವ ಮಗುವಿನ ಬಗ್ಗೆ ತಿಳಿಸಲು:

🌐 ${websiteLink}

ನಾವು ಒಟ್ಟಿಗೆ ಸೇರಿ ${name || 'ಮಗು'} ಅವರನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮನೆಗೆ ತಲುಪಿಸೋಣ 🙏

#ಕಾಣೆಯಾದಮಗು #HelpFind${name ? ` ${name}` : ''}`;
    } else {
      // English Message
      return `🚨 MISSING CHILD ALERT 🚨

Name: ${name || 'Unknown'}

Age: ${age || 'N/A'} years

Gender: ${gender || 'N/A'}

Last Seen: ${last_seen_location || 'N/A'}

Date: ${last_seen_date || (created_at ? new Date(created_at).toLocaleDateString() : 'N/A')}

Wearing: ${clothingDescription}

If you have any information, please contact:

👮‍♂️ Helpline: ${helplineNumber}

📞 Parent Contact: ${guardian_contact || 'N/A'}

You can view full details or upload sightings at:

🌐 ${websiteLink}

Let's unite and bring ${name || 'this child'} home safely. 🙏

#MissingChild #HelpFind${name ? ` ${name}` : ''}`;
    }
  };

  const handleWhatsAppShare = () => {
    const message = generateWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    
    // Open in new tab/window
    window.open(whatsappUrl, '_blank', 'width=600,height=700');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gradient-to-br from-dark-blue to-gray-800 border-2 border-pink/50 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="bg-pink/20 border-b-2 border-pink/30 p-4 flex items-center justify-between sticky top-0 bg-gradient-to-r from-dark-blue to-gray-800 z-10">
          <h2 className="text-2xl font-bold text-pink">Case Details</h2>
          <button
            onClick={onClose}
            className="text-light-pink hover:text-pink text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-lg hover:bg-pink/20 transition-colors"
            aria-label="Close modal"
            title="Close modal"
          >
            ×
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Photo */}
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden border-2 border-pink/50 shadow-lg">
                <img
                  src={photo_url}
                  alt={name}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              
              {/* Status and Priority Badges */}
              <div className="flex flex-col items-center gap-2">
                <div className={`px-4 py-2 rounded-lg text-sm font-bold ${
                  status === 'found' ? 'bg-green-500/30 text-green-300 border-2 border-green-500/50' :
                  status === 'matched' ? 'bg-blue-500/30 text-blue-300 border-2 border-blue-500/50' :
                  status === 'closed' ? 'bg-gray-500/30 text-gray-300 border-2 border-gray-500/50' :
                  'bg-red-500/30 text-red-300 border-2 border-red-500/50'
                }`}>
                  Status: {status || 'Missing'}
                </div>
                {priority && (
                  <div className={`px-4 py-2 rounded-lg text-sm font-bold ${
                    priority === 'high' ? 'bg-red-600/30 text-red-300 border-2 border-red-500/50' :
                    priority === 'medium' ? 'bg-yellow-600/30 text-yellow-300 border-2 border-yellow-500/50' :
                    'bg-green-600/30 text-green-300 border-2 border-green-500/50'
                  }`}>
                    Priority: {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-4">
              <div className="bg-pink/10 rounded-lg p-4 border border-pink/30">
                <h3 className="text-xl font-bold text-pink mb-3 pb-2 border-b border-pink/30">
                  Personal Information
                </h3>
                <div className="space-y-2 text-light-pink">
                  <p><span className="font-semibold text-pink">Name:</span> {name || 'Unknown'}</p>
                  {age && <p><span className="font-semibold text-pink">Age:</span> {age}</p>}
                  {gender && <p><span className="font-semibold text-pink">Gender:</span> {gender}</p>}
                  {id && <p><span className="font-semibold text-pink">Case ID:</span> {id}</p>}
                </div>
              </div>

              <div className="bg-pink/10 rounded-lg p-4 border border-pink/30">
                <h3 className="text-xl font-bold text-pink mb-3 pb-2 border-b border-pink/30">
                  Last Seen Information
                </h3>
                <div className="space-y-2 text-light-pink">
                  {last_seen_location && (
                    <p><span className="font-semibold text-pink">Location:</span> {last_seen_location}</p>
                  )}
                  {last_seen_date && (
                    <p><span className="font-semibold text-pink">Date:</span> {last_seen_date}</p>
                  )}
                </div>
              </div>

              {description && (
                <div className="bg-pink/10 rounded-lg p-4 border border-pink/30">
                  <h3 className="text-xl font-bold text-pink mb-3 pb-2 border-b border-pink/30">
                    Description
                  </h3>
                  <p className="text-light-pink whitespace-pre-wrap">{description}</p>
                </div>
              )}

              {guardian_contact && (
                <div className="bg-pink/10 rounded-lg p-4 border border-pink/30">
                  <h3 className="text-xl font-bold text-pink mb-3 pb-2 border-b border-pink/30">
                    Contact Information
                  </h3>
                  <p className="text-light-pink">
                    <span className="font-semibold text-pink">Guardian Contact:</span> {guardian_contact}
                  </p>
                </div>
              )}

              {created_at && (
                <div className="text-xs text-light-pink/70 italic">
                  Case created: {new Date(created_at).toLocaleDateString()}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-pink/10 border-t-2 border-pink/30 p-4 sticky bottom-0 bg-gradient-to-r from-dark-blue to-gray-800">
          {/* Language Selection and WhatsApp Share */}
          {status === 'missing' && (
            <div className="mb-4 space-y-3">
              <div className="flex items-center gap-2">
                <label className="text-light-pink/70 text-sm font-medium">Select Language:</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedLanguage('english')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedLanguage === 'english'
                        ? 'bg-pink/30 text-white border border-pink/50'
                        : 'bg-white/5 text-light-pink/60 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setSelectedLanguage('kannada')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedLanguage === 'kannada'
                        ? 'bg-pink/30 text-white border border-pink/50'
                        : 'bg-white/5 text-light-pink/60 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    ಕನ್ನಡ
                  </button>
                </div>
              </div>
              <button
                onClick={handleWhatsAppShare}
                className="w-full bg-green-600/20 hover:bg-green-600/30 text-green-300 font-semibold py-2 px-6 rounded-lg transition-colors duration-200 border border-green-500/50 hover:border-green-500/70 flex items-center justify-center gap-2"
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
          )}
          
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="bg-pink/30 hover:bg-pink/40 text-pink font-semibold py-2 px-6 rounded-lg transition-colors duration-200 border border-pink/50 hover:border-pink/70"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;

