import { useContext } from "react";
import { Card } from "./common/Card";
import { Button } from "./common/Button";
import { ProjectsContext } from "../context/ProjectsContext";

export function Projects() {
  const { projects, loading, error } = useContext(ProjectsContext);

  if (loading) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <p className="text-text-secondary">Loading projects...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <p className="text-red-400">Error loading projects: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Projects</h1>
        <p className="text-text-secondary mt-2">
          Manage and organize your projects
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <Button>+ Create New Project</Button>
      </div>

      {projects.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-text-secondary mb-4">
            No projects yet. Create one to get started!
          </p>
          <Button>+ Create Your First Project</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project._id}>
              <div className="mb-3">
                <h3 className="text-xl font-bold text-text-primary">
                  {project.name}
                </h3>
              </div>

              <p className="text-text-secondary mb-4 text-sm">
                {project.description}
              </p>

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
      )}
    </div>
  );
}

export default Projects;
