import { useContext } from "react";
import { Card } from "./common/Card";
import { UserContext } from "../context/UserContext";
import { AchievementsContext } from "../context/AchievementsContext";

export function Achievements() {
  const { user, loading: userLoading } = useContext(UserContext);
  const {
    achievements,
    loading: achievementsLoading,
    error,
  } = useContext(AchievementsContext);

  const isLoading = userLoading || achievementsLoading;

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <p className="text-text-secondary">Loading achievements...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
          <p className="text-red-400">Error loading achievements: {error}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
        <p className="text-text-secondary">No user data available</p>
      </div>
    );
  }

  const nextLevelXP = Math.floor(user.level / 1) * 100 + 100;

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Achievements</h1>
        <p className="text-text-secondary mt-2">
          Your progress and unlocked achievements
        </p>
      </div>

      {/* Level Info */}
      <Card className="mb-8">
        <div className="text-center">
          <div className="text-6xl font-bold text-accent-default mb-4">⭐</div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">
            Level {user.level}
          </h2>
          <p className="text-text-secondary mb-6">Master Crafter</p>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-text-secondary">Experience Progress</span>
              <span className="text-text-primary font-semibold">
                {user.totalXP.toLocaleString()} / {nextLevelXP.toLocaleString()}{" "}
                XP
              </span>
            </div>
            <div className="bg-bg-primary rounded-full h-4 overflow-hidden">
              <div
                className="bg-accent-default h-full transition-all"
                style={{
                  width: `${Math.min(100, (user.totalXP / nextLevelXP) * 100)}%`,
                }}
              />
            </div>
            <p className="text-text-secondary text-sm mt-2">
              {Math.max(0, nextLevelXP - user.totalXP)} XP until next level
            </p>
          </div>
        </div>
      </Card>

      {/* Achievements Grid */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-4">
          Unlocked Achievements ({achievements.length})
        </h2>

        {achievements.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-4xl mb-4">🏆</div>
            <p className="text-text-secondary">
              Complete tasks and projects to unlock your first achievement!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement) => (
              <Card key={achievement._id}>
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{achievement.icon || "⭐"}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text-primary">
                      {achievement.name}
                    </h3>
                    <p className="text-text-secondary text-sm mt-1">
                      {achievement.description}
                    </p>
                    <div className="flex justify-between items-center mt-4">
                      {achievement.xpReward && (
                        <span className="text-accent-default font-semibold text-sm">
                          +{achievement.xpReward} XP
                        </span>
                      )}
                      <span className="text-text-secondary text-xs">
                        Unlocked{" "}
                        {new Date(achievement.unlockedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Locked Achievements Coming Soon */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-4">
          Coming Soon
        </h2>
        <Card className="text-center">
          <div className="text-4xl mb-4">🔒</div>
          <p className="text-text-secondary">
            Complete more tasks and projects to unlock additional achievements!
          </p>
        </Card>
      </div>
    </div>
  );
}

export default Achievements;
