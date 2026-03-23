import React from 'react';

const EmergencyContacts = () => {
  // Karnataka State Emergency Numbers
  const stateEmergency = [
    { name: 'Police Control Room', number: '100', description: 'Emergency Police Assistance' },
    { name: 'Women Helpline', number: '1091', description: 'Women in Distress' },
    { name: 'Child Helpline', number: '1098', description: 'Child in Distress' },
    { name: 'Ambulance', number: '108', description: 'Medical Emergency' },
    { name: 'Fire Services', number: '101', description: 'Fire Emergency' },
    { name: 'Disaster Management', number: '1070', description: 'Disaster Control Room' },
  ];

  // Bagalkot District Specific Contacts
  const bagalkotDistrict = [
    { 
      name: 'Bagalkot District Police', 
      number: '08354-234567', 
      description: 'District Police Headquarters',
      email: 'spbagalkot@ksp.gov.in'
    },
    { 
      name: 'Bagalkot City Police', 
      number: '08354-232500', 
      description: 'City Police Station'
    },
    { 
      name: 'Bagalkot SP Office', 
      number: '08354-232123', 
      description: 'Superintendent of Police'
    },
    { 
      name: 'Bagalkot District Commissioner', 
      number: '08354-230600', 
      description: 'DC Office'
    },
    { 
      name: 'Bagalkot District Hospital', 
      number: '08354-230201', 
      description: 'District Hospital Emergency'
    },
    { 
      name: 'Bagalkot Fire Station', 
      number: '08354-232101', 
      description: 'Fire & Emergency Services'
    },
    { 
      name: 'Bagalkot Child Welfare Committee', 
      number: '08354-234444', 
      description: 'Child Protection Services'
    },
    { 
      name: 'Bagalkot Women & Child Development', 
      number: '08354-234333', 
      description: 'Women & Child Welfare'
    },
  ];

  // Karnataka Government Child Safety Departments
  const childSafetyDept = [
    { 
      name: 'Karnataka State Child Rights Commission', 
      number: '080-22250123', 
      description: 'State Child Rights Protection',
      location: 'Bangalore'
    },
    { 
      name: 'Karnataka State Women Commission', 
      number: '080-22268586', 
      description: 'Women & Child Welfare',
      location: 'Bangalore'
    },
    { 
      name: 'Karnataka Child Line', 
      number: '1098', 
      description: '24x7 Child Helpline',
      location: 'All Districts'
    },
    { 
      name: 'CID Bangalore - Child Protection Unit', 
      number: '080-22212345', 
      description: 'Criminal Investigation - Child Cases',
      location: 'Bangalore'
    },
  ];

  // NGOs and Support Organizations
  const ngos = [
    { 
      name: 'Childline India Foundation', 
      number: '1098', 
      description: 'National Child Helpline',
      website: 'www.childlineindia.org'
    },
    { 
      name: 'Bachpan Bachao Andolan', 
      number: '1800-102-7222', 
      description: 'Save Childhood Movement',
      website: 'www.bba.org.in'
    },
    { 
      name: 'Child Rights Trust Karnataka', 
      number: '080-41255555', 
      description: 'Child Rights Advocacy',
      location: 'Bangalore'
    },
  ];

  const handleCall = (number) => {
    window.location.href = `tel:${number.replace(/-/g, '')}`;
  };

  const handleSMS = (number) => {
    window.location.href = `sms:${number.replace(/-/g, '')}`;
  };

  const ContactCard = ({ contact, onCall, onSMS }) => (
    <div className="bg-dark-blue border border-pink/30 rounded-lg p-4 hover:border-pink/60 transition-all hover:shadow-lg">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-pink mb-1">{contact.name}</h3>
          <p className="text-sm text-light-pink mb-2">{contact.description}</p>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl font-bold text-peach">{contact.number}</span>
            {contact.email && (
              <span className="text-xs text-light-pink/70">📧 {contact.email}</span>
            )}
          </div>
          {contact.location && (
            <p className="text-xs text-light-pink/70 mb-2">📍 {contact.location}</p>
          )}
          {contact.website && (
            <a 
              href={`https://${contact.website}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-pink hover:underline"
            >
              🌐 {contact.website}
            </a>
          )}
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onCall(contact.number)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          📞 Call
        </button>
        <button
          onClick={() => onSMS(contact.number)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          💬 SMS
        </button>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto p-4 pt-16 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-white">Emergency Contacts</h1>
        <p className="text-xl text-light-pink mb-2">Quick access to emergency services and authorities</p>
        <p className="text-sm text-light-pink/70">Karnataka State & Bagalkot District</p>
      </div>

      {/* State Emergency Numbers */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold mb-4 text-pink flex items-center gap-2">
          🚨 State Emergency Numbers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stateEmergency.map((contact, index) => (
            <ContactCard
              key={index}
              contact={contact}
              onCall={handleCall}
              onSMS={handleSMS}
            />
          ))}
        </div>
      </section>

      {/* Bagalkot District Contacts */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold mb-4 text-pink flex items-center gap-2">
          📍 Bagalkot District Contacts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bagalkotDistrict.map((contact, index) => (
            <ContactCard
              key={index}
              contact={contact}
              onCall={handleCall}
              onSMS={handleSMS}
            />
          ))}
        </div>
      </section>

      {/* Child Safety Departments */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold mb-4 text-pink flex items-center gap-2">
          👶 Child Safety Departments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {childSafetyDept.map((contact, index) => (
            <ContactCard
              key={index}
              contact={contact}
              onCall={handleCall}
              onSMS={handleSMS}
            />
          ))}
        </div>
      </section>

      {/* NGOs and Support */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold mb-4 text-pink flex items-center gap-2">
          🤝 NGOs & Support Organizations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ngos.map((contact, index) => (
            <ContactCard
              key={index}
              contact={contact}
              onCall={handleCall}
              onSMS={handleSMS}
            />
          ))}
        </div>
      </section>

      {/* Quick Emergency Action */}
      <section className="bg-red-600/20 border-2 border-red-500/50 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-red-300">🚨 Quick Emergency Action</h2>
        <div className="space-y-3 text-light-pink">
          <p><strong className="text-pink">For Missing Child:</strong></p>
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>Immediately call Police (100) or Child Helpline (1098)</li>
            <li>Report to nearest police station</li>
            <li>Submit report on this platform</li>
            <li>Contact District Child Welfare Committee</li>
            <li>Share information with local authorities</li>
          </ol>
          <div className="mt-4 p-3 bg-dark-blue rounded">
            <p className="font-semibold text-pink">Remember:</p>
            <p className="text-sm">Time is critical. Report immediately. The first 48 hours are crucial for finding missing children.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmergencyContacts;

