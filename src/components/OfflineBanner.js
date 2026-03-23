import React from 'react';
import useOnline from '../utils/useOnline';

const bannerStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 9999,
  textAlign: 'center',
  padding: '8px 12px',
  background: '#c62828',
  color: 'white',
  fontWeight: 600,
};

export default function OfflineBanner() {
  const online = useOnline();
  if (online) return null;

  return (
    <div style={bannerStyle} role="status" aria-live="polite">
      You are currently offline. Some features may not work — check your network connection.
    </div>
  );
}
