import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';
import PortfolioExport from './pages/PortfolioExport';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="/portfolio-pdf" element={<PortfolioExport />} />
        {/* Old routes from the chat-style site */}
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route path="/chat" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
