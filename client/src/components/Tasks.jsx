import { useContext } from "react";
import { Card } from "./common/Card";
import { Button } from "./common/Button";
import { TasksContext } from "../context/TasksContext";

export function Tasks() {
  const { tasks, loading, error } = useContext(TasksContext);

  if (loading) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <p className="text-text-secondary">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <p className="text-red-400">Error loading tasks: {error}</p>
        </div>
      </div>
    );
  }

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-400 bg-red-900/20";
      case "medium":
        return "text-yellow-400 bg-yellow-900/20";
      case "low":
        return "text-green-400 bg-green-900/20";
      default:
        return "text-text-secondary";
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Tasks</h1>
        <p className="text-text-secondary mt-2">
          Manage your tasks and track progress
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <Button>+ Create New Task</Button>
      </div>

      {/* Active Tasks */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-4">
          Active Tasks ({activeTasks.length})
        </h2>
        {activeTasks.length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-text-secondary">
              No active tasks. Create one to get started!
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {activeTasks.map((task) => (
              <Card key={task._id} className="p-4">
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 cursor-pointer accent-accent-default"
                    defaultChecked={task.completed}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">
                      {task.title}
                    </h3>
                    <p className="text-text-secondary text-sm mt-1">
                      {task.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span
                        className={`text-xs rounded px-2 py-1 font-medium uppercase ${getPriorityColor(
                          task.priority,
                        )}`}
                      >
                        {task.priority} Priority
                      </span>
                      {task.xpReward && (
                        <span className="text-xs bg-accent-default/20 border border-accent-default/50 rounded px-2 py-1 text-accent-default font-medium">
                          +{task.xpReward} XP
                        </span>
                      )}
                    </div>
                    {task.dueDate && (
                      <p className="text-text-secondary text-xs mt-2">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <Button size="sm" variant="ghost">
                    →
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Completed Tasks ({completedTasks.length})
          </h2>
          <div className="space-y-3">
            {completedTasks.map((task) => (
              <Card key={task._id} className="p-4 opacity-60">
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 cursor-pointer accent-accent-default"
                    checked
                    disabled
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary line-through">
                      {task.title}
                    </h3>
                    <p className="text-text-secondary text-xs mt-1">
                      Completed{" "}
                      {new Date(task.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;
