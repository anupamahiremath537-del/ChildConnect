import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { supabase } from '../supabase/client';

const Navbar = () => {
  const [session, setSession] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const linkClasses = ({ isActive }) =>
    `text-accent hover:text-accent transition-all duration-300 ease-in-out transform hover:scale-105 ${isActive ? 'text-lg font-semibold' : ''}`;

  return (
    <nav className="navbar-blur p-2 fixed w-full z-50 top-0 left-0 right-0">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2 transition-colors navbar-logo-glow">
          <img 
            src="/logo.png" 
            alt="ChildConnect Logo" 
            className="h-8 w-auto object-contain navbar-logo-image"
            onError={(e) => {
              // Fallback to text if image not found
              e.target.style.display = 'none';
              const textSpan = e.target.parentElement.querySelector('.navbar-logo-text');
              if (textSpan) textSpan.style.display = 'block';
            }}
          />
          <span className="contrast-text text-2xl font-bold navbar-logo-text" style={{ display: 'none' }}>ChildConnect</span>
        </NavLink>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="text-accent focus:outline-none"
            title={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>

        {/* Desktop and Mobile Menu */}
        <ul className={`md:flex md:space-x-4 items-center ${mobileMenuOpen ? 'flex flex-col absolute top-0 left-0 w-full h-screen bg-dark-bg shadow-lg py-4 px-6 justify-center items-center space-y-6' : 'hidden'}`}>
          <li><NavLink to="/" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/report-missing" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Report Missing</NavLink></li>
          <li><NavLink to="/report-found" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Report Found</NavLink></li>
          <li><NavLink to="/gallery" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Gallery</NavLink></li>
          <li><NavLink to="/success-stories" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Success Stories</NavLink></li>
          <li><NavLink to="/emergency-contacts" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Emergency</NavLink></li>
          <li><NavLink to="/about" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>About</NavLink></li>
          {session?.user && <li><NavLink to="/dashboard" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Dashboard</NavLink></li>}
          {session?.user && <li><NavLink to="/profile" className={linkClasses} onClick={() => setMobileMenuOpen(false)}>Profile</NavLink></li>}
          {session?.user && (
            <li>
              <button
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="text-accent hover:text-accent transition-all duration-300 ease-in-out transform hover:scale-105"
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
