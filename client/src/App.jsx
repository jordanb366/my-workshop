import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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
// ... rest of imports

function App() {
  const userId = "YOUR_USER_ID"; // Will be dynamic later

  return (
    <UserProvider>
      <ProjectsProvider userId={userId}>
        <TasksProvider userId={userId}>
          <IdeasProvider userId={userId}>
            <AchievementsProvider userId={userId}>
              {/* Rest of your app */}
            </AchievementsProvider>
          </IdeasProvider>
        </TasksProvider>
      </ProjectsProvider>
    </UserProvider>
  );
}
