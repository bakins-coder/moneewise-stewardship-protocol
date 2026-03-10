import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon_url?: string;
  awarded_at: string;
}

interface BadgeDisplayProps {
  badges: BadgeItem[];
}

export function BadgeDisplay({ badges }: BadgeDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          🏆 Badges Earned
        </CardTitle>
      </CardHeader>
      <CardContent>
        {badges.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">🎯</div>
            <p>Complete challenges to earn badges!</p>
          </div>
        ) : (
          <ScrollArea className="h-[200px]">
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg border-2 border-amber-200"
                >
                  <div className="text-3xl mb-1">
                    {badge.icon_url || "🏅"}
                  </div>
                  <div className="text-xs font-semibold text-center text-gray-900">
                    {badge.name}
                  </div>
                  <Badge variant="outline" className="text-xs mt-1">
                    {new Date(badge.awarded_at).toLocaleDateString()}
                  </Badge>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
