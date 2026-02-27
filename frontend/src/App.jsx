import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ProcessingPage from './pages/ProcessingPage';
import RecommendationsPage from './pages/RecommendationsPage';
import JobBoardPage from './pages/JobBoardPage';
import JobReportPage from './pages/JobReportPage';
import ResumeOptimizationPage from './pages/ResumeOptimizationPage';
import Navbar from './components/Navbar';
import { db } from './firebase'; // Import Firebase connection

function App() {
  // Simple check to confirm Firebase initialized without crashing
  if (db) {
    console.log("Firebase Database Connected Successfully:", db.app.options.projectId);
  }

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/processing" element={<ProcessingPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/jobs" element={<JobBoardPage />} />
            <Route path="/report/:jobId" element={<JobReportPage />} />
            <Route path="/optimize" element={<ResumeOptimizationPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
