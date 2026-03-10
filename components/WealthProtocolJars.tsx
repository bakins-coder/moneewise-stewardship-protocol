import { Card, CardContent } from "@/components/ui/card";
import { WealthProtocolService, Allocation } from "../services/WealthProtocolService";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface WealthProtocolJarsProps {
    balances: Allocation;
    currency: string;
    locale: string;
}

export function WealthProtocolJars({ balances, currency, locale }: WealthProtocolJarsProps) {
    const metadata = WealthProtocolService.getJarMetadata();
    const total = Object.values(balances).reduce((a, b) => a + b, 0);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency,
            minimumFractionDigits: 2,
        }).format(amount / 100);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    🏺 MoneeWise Wealth Protocol Jars
                </h2>
                <Badge variant="outline" className="text-[10px] uppercase tracking-wider text-blue-600 border-blue-200 bg-blue-50">
                    Wealth Stewardship Protocol
                </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {Object.entries(metadata).map(([key, jar]) => {
                    const balance = balances[key as keyof Allocation] || 0;
                    const percentageOfTotal = total > 0 ? (balance / total) * 100 : jar.percentage;

                    return (
                        <Card key={key} className="overflow-hidden border-2 hover:shadow-md transition-shadow">
                            <div className={`h-1.5 w-full bg-${jar.color}-500`} />
                            <CardContent className="p-4 space-y-3">
                                <div className="flex justify-between items-start">
                                    <span className="text-2xl">{jar.icon}</span>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase">{jar.percentage}% Weight</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm">{jar.label}</h3>
                                    <p className="text-lg font-black text-gray-900">{formatCurrency(balance)}</p>
                                </div>
                                <Progress value={percentageOfTotal} className="h-1" />
                                <p className="text-[10px] text-gray-500 leading-tight">
                                    {jar.description}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
