import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SeasonGuide from './pages/SeasonGuide';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/season/:season" element={<SeasonGuide />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
