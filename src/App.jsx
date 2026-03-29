import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Templates from './pages/Templates';
import Tips from './pages/Tips';
import DemoModal from './components/DemoModal';
import OnboardingModal from './components/OnboardingModal';

export default function App() {
  const [demoState, setDemoState] = useState({ isOpen: false, isLimit: false });
  
  const openDemo = (isLimit = false) => setDemoState({ isOpen: true, isLimit });
  const closeDemo = () => setDemoState({ isOpen: false, isLimit: false });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing onOpenDemo={() => openDemo(false)} />} />
        <Route path="/app" element={<Layout onOpenDemo={() => openDemo(false)} onOpenPaywall={() => openDemo(true)} />}>
          <Route index element={<Home onOpenPaywall={() => openDemo(true)} />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="templates" element={<Templates />} />
          <Route path="tips" element={<Tips />} />
        </Route>
      </Routes>
      
      {demoState.isOpen && <DemoModal onClose={closeDemo} isLimitReached={demoState.isLimit} />}
      <OnboardingModal />
    </BrowserRouter>
  );
}
