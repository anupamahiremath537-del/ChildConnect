import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen text-light-pink p-8 pt-16 overflow-y-auto">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold text-center text-pink mb-12">About ChildConnect</h1>

        <section className="mb-16">
          <h2 className="text-4xl font-semibold contrast-text mb-6 text-center">Our Mission</h2>
          <p className="text-lg leading-relaxed text-center max-w-3xl mx-auto text-gray-custom">
            At ChildConnect, our mission is to create a safer world for children by leveraging technology to connect communities, facilitate rapid reporting of missing and found children, and provide a centralized platform for vital information. We believe that every child deserves to grow up in a safe environment, and our platform is dedicated to supporting families and authorities in critical times.
          </p>
        </section>

        <section className="mb-16 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="rounded-lg shadow-xl border border-gray-700 bg-gradient-to-br from-pink/20 to-violet/20 p-8 flex items-center justify-center h-64">
              <div className="text-center">
                <div className="text-6xl mb-4">🤝</div>
                <p className="text-light-pink text-lg font-semibold">Community Support</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-semibold contrast-text mb-6">How We Help</h2>
            <ul className="list-disc list-inside text-lg leading-relaxed space-y-3 text-gray-custom">
              <li>
                <span className="font-bold text-pink">Rapid Reporting:</span> Quickly report missing or found children with essential details and photos.
              </li>
              <li>
                <span className="font-bold text-pink">Community Engagement:</span> Connect with a network of concerned citizens and authorities.
              </li>
              <li>
                <span className="font-bold text-pink">Interactive Map:</span> Visualize last seen locations and areas of interest to aid in searches.
              </li>
              <li>
                <span className="font-bold text-pink">Secure Database:</span> A reliable and secure platform to store and manage case information.
              </li>
              <li>
                <span className="font-bold text-pink">Dashboard for Authorities:</span> Tools for verified users to manage cases and coordinate efforts effectively.
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16 flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="md:w-1/2">
            <div className="rounded-lg shadow-xl border border-gray-700 bg-gradient-to-br from-violet/20 to-pink/20 p-8 flex items-center justify-center h-64">
              <div className="text-center">
                <div className="text-6xl mb-4">💻</div>
                <p className="text-light-pink text-lg font-semibold">Technology for Safety</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-semibold contrast-text mb-6">Our Technology</h2>
            <p className="text-lg leading-relaxed text-gray-custom">
              ChildConnect is built using modern web technologies to ensure a robust, scalable, and user-friendly experience. We utilize React for a dynamic frontend, Tailwind CSS for responsive and elegant design, and Supabase for secure backend services including authentication and database management. Our interactive maps are powered by Leaflet, providing crucial geographical context for every case.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-semibold contrast-text mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1: Report a Case */}
            <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-pink text-6xl mb-4 font-bold">1</div>
              <div className="text-pink text-5xl mb-4">{/* SVG Placeholder for Report */}</div>
              <h3 className="text-2xl font-bold contrast-text mb-2">Report a Case</h3>
              <p className="text-gray-custom">Quickly submit details for missing or found children.</p>
            </div>

            {/* Step 2: Community Alert */}
            <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-pink text-6xl mb-4 font-bold">2</div>
              <div className="text-pink text-5xl mb-4">{/* SVG Placeholder for Alert */}</div>
              <h3 className="text-2xl font-bold contrast-text mb-2">Community Alert</h3>
              <p className="text-gray-custom">Information is shared with the community for wider reach.</p>
            </div>

            {/* Step 3: Map & Search */}
            <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-pink text-6xl mb-4 font-bold">3</div>
              <div className="text-pink text-5xl mb-4">{/* SVG Placeholder for Map/Search */}</div>
              <h3 className="text-2xl font-bold contrast-text mb-2">Map & Search</h3>
              <p className="text-gray-custom">Utilize interactive maps and search filters to aid in tracking.</p>
            </div>

            {/* Step 4: Resolution */}
            <div className="navbar-blur p-6 rounded-lg shadow-lg text-center border border-gray-700 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-pink text-6xl mb-4 font-bold">4</div>
              <div className="text-pink text-5xl mb-4">{/* SVG Placeholder for Resolution */}</div>
              <h3 className="text-2xl font-bold contrast-text mb-2">Resolution</h3>
              <p className="text-gray-custom">Cases are updated and resolved as children are found.</p>
            </div>
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-4xl font-semibold contrast-text mb-6">Join Us</h2>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto mb-8 text-gray-custom">
            Your involvement can make a significant difference. Whether you're a concerned citizen, a law enforcement official, or an organization dedicated to child welfare, we invite you to join the ChildConnect community. Together, we can work towards a future where every child is safe and accounted for.
          </p>
          <a
            href="/login"
            className="bg-pink text-dark-blue font-bold py-3 px-8 rounded-full text-xl hover:bg-peach transition-colors duration-300"
          >
            Get Started
          </a>
        </section>
      </div>
    </div>
  );
};

export default About;