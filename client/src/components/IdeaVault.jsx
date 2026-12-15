import { useContext } from "react";
import { Card } from "./common/Card";
import { Button } from "./common/Button";
import { IdeasContext } from "../context/IdeasContext";

export function IdeaVault() {
  const { ideas, loading, error } = useContext(IdeasContext);

  if (loading) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <p className="text-text-secondary">Loading ideas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <p className="text-red-400">Error loading ideas: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Idea Vault</h1>
        <p className="text-text-secondary mt-2">
          Capture and organize ideas for future projects
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <Button>+ Add New Idea</Button>
      </div>

      {ideas.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-text-secondary mb-4">
            No ideas yet. Capture your first idea!
          </p>
          <Button>+ Add Your First Idea</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ideas.map((idea) => (
            <Card key={idea._id}>
              <div className="mb-3">
                <h3 className="text-lg font-bold text-text-primary">
                  {idea.title}
                </h3>
              </div>

              <p className="text-text-secondary mb-4 text-sm">
                {idea.description}
              </p>

              <div className="pt-4 border-t border-border-light">
                <p className="text-text-secondary text-xs mb-3">
                  Captured {new Date(idea.createdAt).toLocaleDateString()}
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" className="flex-1">
                    View
                  </Button>
                  <Button size="sm" variant="secondary" className="flex-1">
                    Convert to Project
                  </Button>
                  <Button size="sm" variant="ghost" className="flex-1">
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default IdeaVault;
