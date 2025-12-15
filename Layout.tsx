import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import FloatingChatHead from './components/FloatingChatHead';
import ChatOverlay from './components/ChatOverlay';

const Layout: React.FC = () => {
  const location = useLocation();
  
  // Routes where the chathead should NOT appear (onboarding flow)
  const isExcludedRoute = 
    location.pathname === '/' || 
    location.pathname === '/welcome' || 
    location.pathname.startsWith('/onboarding');

  return (
    <>
      <Outlet />
      
      {!isExcludedRoute && (
        <>
          <FloatingChatHead />
          <ChatOverlay />
        </>
      )}
    </>
  );
};

export default Layout;