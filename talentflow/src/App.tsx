import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Roles from './pages/Roles';
import RoleDetail from './pages/RoleDetail';
import Candidates from './pages/Candidates';
import ResumeCenter from './pages/ResumeCenter';
import Interviews from './pages/Interviews';
import InterviewDetail from './pages/InterviewDetail';
import Pipeline from './pages/Pipeline';
import TalentPool from './pages/TalentPool';
import TalentPoolDetail from './pages/TalentPoolDetail';
import AIAssistant from './pages/AIAssistant';
import OfferGenerator from './pages/OfferGenerator';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import ContractManagement from './pages/ContractManagement';
import UserManagement from './pages/UserManagement';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="roles" element={<Roles />} />
          <Route path="roles/:id" element={<RoleDetail />} />
          <Route path="candidates" element={<Candidates />} />
          <Route path="resume-center" element={<ResumeCenter />} />
          <Route path="interviews" element={<Interviews />} />
          <Route path="interviews/:candidateId" element={<InterviewDetail />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="talent-pool" element={<TalentPool />} />
          <Route path="talent-pool/:id" element={<TalentPoolDetail />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="offer-generator" element={<OfferGenerator />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="contracts" element={<ContractManagement />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
