import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Projects from "./components/Projects";
import Tasks from "./components/Tasks";
import IdeaVault from "./components/IdeaVault";
import Achievements from "./components/Achievements";
import "./App.css";

import { UserProvider } from "./context/UserContext";
import { ProjectsProvider } from "./context/ProjectsContext";
import { TasksProvider } from "./context/TasksContext";
import { IdeasProvider } from "./context/IdeasContext";
import { AchievementsProvider } from "./context/AchievementsContext";

function AppContent() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 md:ml-64">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/ideas" element={<IdeaVault />} />
          <Route path="/achievements" element={<Achievements />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initializeUser = async () => {
      try {
        const storedUserId = localStorage.getItem("workshopUserId");

        if (storedUserId) {
          setUserId(storedUserId);
        } else {
          const apiUrl =
            import.meta.env.VITE_API_URL || "http://localhost:6000/api";

          const response = await fetch(`${apiUrl}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: `User_${Date.now()}`,
              email: `user_${Date.now()}@workshop.local`,
            }),
          });

          if (response.ok) {
            const data = await response.json();
            const newUserId = data.data._id;
            localStorage.setItem("workshopUserId", newUserId);
            setUserId(newUserId);
          } else {
            const errorText = await response.text();
            console.error("Failed to create user:", response.status, errorText);
            setError("Failed to create user. Backend may not be running.");
          }
        }
      } catch (err) {
        console.error("Error initializing user:", err);
        setError(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    initializeUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg-secondary">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            My Workshop
          </h1>
          <p className="text-text-secondary">Initializing...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg-secondary">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            ⚠️ Error
          </h1>
          <p className="text-red-400 mb-4">{error}</p>
          <p className="text-text-secondary text-sm">
            Make sure your backend is running on http://localhost:6000
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-accent-default text-white rounded hover:bg-accent-default/80"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg-secondary">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Error</h1>
          <p className="text-text-secondary">
            Could not initialize app. Please refresh and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <UserProvider userId={userId}>
        <ProjectsProvider userId={userId}>
          <TasksProvider userId={userId}>
            <IdeasProvider userId={userId}>
              <AchievementsProvider userId={userId}>
                <AppContent />
              </AchievementsProvider>
            </IdeasProvider>
          </TasksProvider>
        </ProjectsProvider>
      </UserProvider>
    </Router>
  );
}

export default App;
