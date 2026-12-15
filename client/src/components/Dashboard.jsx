import { useContext } from "react";
import { Card } from "./common/Card";
import { Button } from "./common/Button";
import { StatsSummary } from "./common/StatsSummary";
import { UserContext } from "../context/UserContext";
import { ProjectsContext } from "../context/ProjectsContext";
import { TasksContext } from "../context/TasksContext";

export function Dashboard() {
  const {
    user,
    loading: userLoading,
    error: userError,
  } = useContext(UserContext);
  const { projects, loading: projectsLoading } = useContext(ProjectsContext);
  const { tasks, loading: tasksLoading } = useContext(TasksContext);

  const isLoading = userLoading || projectsLoading || tasksLoading;

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 space-y-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-text-secondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (userError) {
    return (
      <div className="p-4 md:p-8 space-y-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
            <p className="text-red-400">Error loading dashboard: {userError}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-4 md:p-8 space-y-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-text-secondary">No user data available</p>
        </div>
      </div>
    );
  }

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const activeProjectsCount = projects.length;
  const nextLevelXP = Math.floor(user.level / 1) * 100 + 100;
  const xpToNextLevel = Math.max(0, nextLevelXP - user.totalXP);
  const todaysFocusTask = activeTasks.length > 0 ? activeTasks[0] : null;

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-text-primary">
          Welcome, {user.username}!
        </h1>
        <p className="text-text-secondary mt-2">
          Let's make progress on your projects today.
        </p>
      </div>

      {/* Stats Summary */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsSummary
          icon="📁"
          label="Active Projects"
          value={activeProjectsCount}
          subtext="in progress"
        />
        <StatsSummary
          icon="✓"
          label="Completed Tasks"
          value={completedTasksCount}
          subtext="this month"
        />
        <StatsSummary
          icon="⭐"
          label="Total XP"
          value={`${user.totalXP.toLocaleString()}`}
          subtext={`Level ${user.level}`}
        />
      </div>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Focus */}
        <div className="lg:col-span-2">
          <Card>
            {todaysFocusTask ? (
              <>
                <div className="mb-4">
                  <p className="text-text-secondary text-sm font-medium uppercase">
                    📌 Today's Focus
                  </p>
                  <h2 className="text-2xl font-bold text-text-primary mt-2">
                    {todaysFocusTask.title}
                  </h2>
                </div>
                {todaysFocusTask.projectId && (
                  <p className="text-text-secondary mb-4">
                    Part of{" "}
                    <span className="text-accent-default font-semibold">
                      a project
                    </span>
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mb-6">
                  {todaysFocusTask.priority && (
                    <span className="bg-bg-primary border border-border-light rounded px-3 py-1 text-sm text-text-secondary">
                      Priority:{" "}
                      {todaysFocusTask.priority.charAt(0).toUpperCase() +
                        todaysFocusTask.priority.slice(1)}
                    </span>
                  )}
                  {todaysFocusTask.xpReward && (
                    <span className="bg-accent-default/20 border border-accent-default/50 rounded px-3 py-1 text-sm text-accent-default font-medium">
                      +{todaysFocusTask.xpReward} XP
                    </span>
                  )}
                </div>
                <div className="flex gap-3">
                  <Button>Start Task</Button>
                  <Button variant="secondary">View Details</Button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-text-secondary">
                  No active tasks. Create one to get started!
                </p>
                <Button className="mt-4">+ Create Task</Button>
              </div>
            )}
          </Card>
        </div>

        {/* Quick Stats */}
        <div>
          <Card>
            <p className="text-text-secondary text-sm font-medium uppercase mb-4">
              📈 Your Progress
            </p>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-text-primary font-semibold">
                    Level {user.level}
                  </span>
                  <span className="text-text-secondary text-sm">
                    {user.totalXP.toLocaleString()} XP
                  </span>
                </div>
                <div className="bg-bg-primary rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-accent-default h-full transition-all"
                    style={{
                      width: `${Math.min(100, (user.totalXP / nextLevelXP) * 100)}%`,
                    }}
                  />
                </div>
                <p className="text-text-secondary text-xs mt-2">
                  {xpToNextLevel} XP to Level {user.level + 1}
                </p>
              </div>

              <div>
                <p className="text-text-primary font-semibold mb-2">
                  Active Tasks
                </p>
                <p className="text-3xl font-bold text-accent-default">
                  {activeTasks.length}
                </p>
                <p className="text-text-secondary text-sm mt-1">
                  {completedTasksCount} completed
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Projects */}
      {projects.length > 0 && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Recent Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.slice(0, 2).map((project) => (
              <Card key={project._id}>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {project.name}
                </h3>
                <p className="text-text-secondary text-sm mb-3">
                  {project.description}
                </p>
                <Button variant="secondary" size="sm">
                  View Project
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
