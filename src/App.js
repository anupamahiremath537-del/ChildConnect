import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ToastProvider } from './components/ToastProvider';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ReportMissing from './pages/ReportMissing';
import ReportFound from './pages/ReportFound';
import CaseDetail from './pages/CaseDetail';
import About from './pages/About';
import EmergencyContacts from './pages/EmergencyContacts';
import SuccessStories from './pages/SuccessStories';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <ToastProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/report-missing" element={<ReportMissing />} />
          <Route path="/report-found" element={<ReportFound />} />
          <Route path="/case/:id" element={<CaseDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/emergency-contacts" element={<EmergencyContacts />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </ToastProvider>
    </Router>
  );
}

export default App;