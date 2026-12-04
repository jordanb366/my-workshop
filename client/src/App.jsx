import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import Tasks from './components/Tasks';
import IdeaVault from './components/IdeaVault';
import Achievements from './components/Achievements';
import './App.css';

export function App() {
  return (
    <Router>
      <div className="bg-bg-primary min-h-screen text-text-primary">
        <Sidebar />
        <main className="pt-16 md:pt-0 md:ml-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/ideas" element={<IdeaVault />} />
            <Route path="/achievements" element={<Achievements />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
