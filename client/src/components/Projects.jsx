import { Card } from './common/Card';
import { Button } from './common/Button';
import { placeholderData } from '../data/placeholder';

export function Projects() {
  const { projects } = placeholderData;

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Projects</h1>
        <p className="text-text-secondary mt-2">Manage and organize your projects</p>
      </div>

      <div className="flex gap-4 mb-8">
        <Button>+ Create New Project</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id}>
            <div className="mb-3">
              <h3 className="text-xl font-bold text-text-primary">{project.name}</h3>
              <p className="text-text-secondary text-sm mt-1">{project.category}</p>
            </div>

            <p className="text-text-secondary mb-4 text-sm">{project.description}</p>

            <div className="mb-4 pb-4 border-b border-border-light">
              <div className="flex justify-between items-center mb-2">
                <span className="text-text-secondary text-xs">Completion</span>
                <span className="text-text-primary font-semibold text-sm">{project.progress}%</span>
              </div>
              <div className="bg-bg-primary rounded-full h-2 overflow-hidden">
                <div
                  className="h-full"
                  style={{
                    width: `${project.progress}%`,
                    backgroundColor: project.color,
                  }}
                />
              </div>
              <p className="text-text-secondary text-xs mt-2">
                {project.completedTasks} of {project.tasks} tasks completed
              </p>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="secondary" className="flex-1">
                View
              </Button>
              <Button size="sm" variant="secondary" className="flex-1">
                Edit
              </Button>
              <Button size="sm" variant="ghost" className="flex-1">
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Projects;
