import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { ScoresList } from './pages/ScoresList';
import { ToolsList } from './pages/ToolsList';
import { Chat } from './pages/Chat';
import { SystemView } from './pages/SystemView';
// Scores
import { SofaScore } from './pages/scores/SofaScore';
import { ApacheIIScore } from './pages/scores/ApacheIIScore';
import { LisScore } from './pages/scores/LisScore';
import { RifleScore } from './pages/scores/RifleScore';
import { GcsScore } from './pages/scores/GcsScore';
import { QsofaScore } from './pages/scores/QsofaScore';
import { NutricScore } from './pages/scores/NutricScore';
import { RoxScore } from './pages/scores/RoxScore';
import { HacorScore } from './pages/scores/HacorScore';
// Tools
import { PaFiCalculator } from './pages/tools/PaFiCalculator';
export function App() {
  return <Router>
      <Layout>
        <Routes>
          {/* Main Tabs */}
          <Route path="/" element={<Home />} />
          <Route path="/scores" element={<ScoresList />} />
          <Route path="/tools" element={<ToolsList />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/chat" element={<Chat />} />

          {/* System Views */}
          <Route path="/system/:systemId" element={<SystemView />} />

          {/* Individual Scores */}
          <Route path="/scores/sofa" element={<SofaScore />} />
          <Route path="/scores/apache-ii" element={<ApacheIIScore />} />
          <Route path="/scores/lis" element={<LisScore />} />
          <Route path="/scores/rifle" element={<RifleScore />} />
          <Route path="/scores/gcs" element={<GcsScore />} />
          <Route path="/scores/qsofa" element={<QsofaScore />} />
          <Route path="/scores/nutric" element={<NutricScore />} />
          <Route path="/scores/rox" element={<RoxScore />} />
          <Route path="/scores/hacor" element={<HacorScore />} />

          {/* Individual Tools */}
          <Route path="/tools/pafi" element={<PaFiCalculator />} />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </Router>;
}