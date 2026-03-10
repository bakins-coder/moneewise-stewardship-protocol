import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import tortoiseBank from "../assets/moneewise-tortoise.png";

interface TokenDisplayProps {
  tokenBalance: number;
  onRedeem: () => void;
}

export function TokenDisplay({ tokenBalance, onRedeem }: TokenDisplayProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Your Shells</p>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold text-blue-600">{tokenBalance}</span>
              <span className="text-2xl">🐚</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 text-sm text-gray-600">
          <p className="mb-1">💡 <span className="font-semibold">Earn shells</span> by completing chores!</p>
          <p className="flex items-center gap-2">
            <img src={tortoiseBank} alt="MoneeWise" className="w-5 h-5" />
            <span className="font-semibold">Redeem shells</span> for real money in your Ajapsi Bank
          </p>
        </div>

        <Button
          onClick={onRedeem}
          disabled={tokenBalance === 0}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
        >
          🐚 Redeem Shells
        </Button>
      </div>
    </Card>
  );
}
