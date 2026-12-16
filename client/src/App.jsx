import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import IntersectObserver from '@/components/common/IntersectObserver';
import { Toaster } from '@/components/ui/sonner';
import { routes } from './routes';

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <IntersectObserver />
        <div className="flex flex-col min-h-screen bg-[#050814]">
          <div className="flex-grow">
            <Routes>
              {routes.map((route, index) => (
                <Route key={index} path={route.path} element={route.element} />
              ))}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
        <Toaster theme="dark" richColors position="bottom-right" />
      </Router>
    </MotionConfig>
  );
};

export default App;
