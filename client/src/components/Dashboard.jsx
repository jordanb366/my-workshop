import { Card } from './common/Card';
import { Button } from './common/Button';
import { StatsSummary } from './common/StatsSummary';
import { placeholderData } from '../data/placeholder';

export function Dashboard() {
  const { stats, projects, tasks, todaysFocus, user } = placeholderData;
  const activeTasks = tasks.filter(t => !t.completed);

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-text-primary">Welcome, {user.name}!</h1>
        <p className="text-text-secondary mt-2">Let's make progress on your projects today.</p>
      </div>

      {/* Stats Summary */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsSummary
          icon="📁"
          label="Active Projects"
          value={stats.activeProjects}
          subtext="in progress"
        />
        <StatsSummary
          icon="✓"
          label="Completed Tasks"
          value={stats.completedTasks}
          subtext="this month"
        />
        <StatsSummary
          icon="⭐"
          label="Total XP"
          value={`${stats.totalXP.toLocaleString()}`}
          subtext={`Level ${user.level}`}
        />
      </div>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Focus */}
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-4">
              <p className="text-text-secondary text-sm font-medium uppercase">📌 Today's Focus</p>
              <h2 className="text-2xl font-bold text-text-primary mt-2">
                {todaysFocus.taskTitle}
              </h2>
            </div>
            <p className="text-text-secondary mb-4">
              Part of <span className="text-accent-default font-semibold">{todaysFocus.projectName}</span>
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-bg-primary border border-border-light rounded px-3 py-1 text-sm text-text-secondary">
                Priority: {todaysFocus.priority.charAt(0).toUpperCase() + todaysFocus.priority.slice(1)}
              </span>
              <span className="bg-bg-primary border border-border-light rounded px-3 py-1 text-sm text-text-secondary">
                Est. time: {todaysFocus.timeEstimate}
              </span>
            </div>
            <div className="flex gap-3">
              <Button>Start Task</Button>
              <Button variant="secondary">View Details</Button>
            </div>
          </Card>
        </div>

        {/* Quick Stats */}
        <div>
          <Card>
            <p className="text-text-secondary text-sm font-medium uppercase mb-4">📈 Your Progress</p>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-text-primary font-semibold">Level {user.level}</span>
                  <span className="text-text-secondary text-sm">{user.totalXP.toLocaleString()} XP</span>
                </div>
                <div className="bg-bg-primary rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-accent-default h-full transition-all"
                    style={{
                      width: `${(user.totalXP / user.nextLevelXP) * 100}%`,
                    }}
                  />
                </div>
                <p className="text-text-secondary text-xs mt-2">
                  {user.nextLevelXP - user.totalXP} XP to Level {user.level + 1}
                </p>
              </div>

              <div>
                <p className="text-text-primary font-semibold mb-2">Active Tasks</p>
                <p className="text-3xl font-bold text-accent-default">{activeTasks.length}</p>
                <p className="text-text-secondary text-sm mt-1">
                  {tasks.filter(t => t.completed).length} completed
                </p>
              </div>

              <div>
                <p className="text-text-primary font-semibold mb-2">Completion Rate</p>
                <p className="text-3xl font-bold text-accent-default">
                  {Math.round(
                    (tasks.filter(t => t.completed).length / tasks.length) * 100
                  )}%
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Active Projects */}
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Active Projects</h2>
          <p className="text-text-secondary mt-1">
            {projects.length} project{projects.length !== 1 ? 's' : ''} in progress
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">{project.name}</h3>
                  <p className="text-text-secondary text-sm mt-1">{project.category}</p>
                </div>
                <div
                  className="text-2xl font-bold"
                  style={{ color: project.color }}
                >
                  {project.progress}%
                </div>
              </div>

              <p className="text-text-secondary text-sm mb-4">{project.description}</p>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-text-secondary text-xs">Progress</span>
                  <span className="text-text-secondary text-xs">
                    {project.completedTasks} / {project.tasks} tasks
                  </span>
                </div>
                <div className="bg-bg-primary rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${project.progress}%`,
                      backgroundColor: project.color,
                    }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="flex-1">
                  View Project
                </Button>
                <Button size="sm" className="flex-1">
                  Add Task
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-6xl mx-auto pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Quick Actions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button size="lg" className="justify-center">
            + Create New Project
          </Button>
          <Button size="lg" variant="secondary" className="justify-center">
            + Add Task
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
