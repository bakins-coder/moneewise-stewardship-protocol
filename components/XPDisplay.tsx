import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import tortoiseBank from "../assets/moneewise-tortoise.png";

interface XPDisplayProps {
  xp: number;
  level: number;
  tier: string;
}

export function XPDisplay({ xp, level, tier }: XPDisplayProps) {
  const xpForNextLevel = level * 100;
  const currentLevelXP = xp % 100;
  const progress = (currentLevelXP / 100) * 100;

  const tierEmojis: Record<string, string> = {
    Explorer: "🔍",
    Builder: "🏗️",
    Investor: "💼",
    Mentor: "🎓",
  };

  const tierColors: Record<string, string> = {
    Explorer: "from-green-500 to-emerald-500",
    Builder: "from-blue-500 to-cyan-500",
    Investor: "from-purple-500 to-pink-500",
    Mentor: "from-amber-500 to-orange-500",
  };

  return (
    <Card className="bg-gradient-to-br from-[#E53935]/5 to-amber-500/5 border-2 border-[#E53935]/20">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${tierColors[tier] || tierColors.Explorer} flex items-center justify-center shadow-lg p-2`}>
            {tier && tierEmojis[tier] ? (
              <span className="text-3xl">{tierEmojis[tier]}</span>
            ) : (
              <img src={tortoiseBank} alt="MoneeWise" className="w-full h-full object-contain" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-gray-900">Level {level}</span>
              <span className="text-sm text-gray-600">{tier} Tier</span>
            </div>
            <div className="text-sm text-gray-600">{xp} XP Total</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-600">
            <span>{currentLevelXP} XP</span>
            <span>{xpForNextLevel} XP to Level {level + 1}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}
