import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ExternalLink } from "lucide-react";
import { WealthProtocolService, Allocation } from "../services/WealthProtocolService";
import { BlockchainService } from "../services/BlockchainService";

interface Transaction {
  id: string;
  type: string;
  amount: number;
  note?: string;
  created_at: string;
  balance_after: number;
  tx_hash?: string; // Optional for blockchain view
  status?: string; // Optional for blockchain view
}

interface TransactionListProps {
  transactions: Transaction[];
  currency: string;
  isBlockchainView?: boolean;
}

export function TransactionList({ transactions, currency, isBlockchainView = false }: TransactionListProps) {
  const formatCurrency = (amount: number) => {
    const formatted = (amount / 100).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${currency} ${formatted}`;
  };

  const transactionIcons: Record<string, string> = {
    CREDIT: "💰",
    DEBIT: "💸",
    TRANSFER_IN: "📥",
    TRANSFER_OUT: "📤",
    INTEREST: "📈",
    LOAN_DISBURSEMENT: "🏦",
    LOAN_PAYMENT: "💳",
    PENALTY: "⚠️",
    REDEEM_SHELLS: "🐚",
    AWARD_REWARD: "🏆",
  };

  const transactionColors: Record<string, string> = {
    CREDIT: "text-green-700 bg-green-50 border-green-200",
    DEBIT: "text-red-700 bg-red-50 border-red-200",
    TRANSFER_IN: "text-blue-700 bg-blue-50 border-blue-200",
    TRANSFER_OUT: "text-orange-700 bg-orange-50 border-orange-200",
    INTEREST: "text-purple-700 bg-purple-50 border-purple-200",
    LOAN_DISBURSEMENT: "text-cyan-700 bg-cyan-50 border-cyan-200",
    LOAN_PAYMENT: "text-indigo-700 bg-indigo-50 border-indigo-200",
    PENALTY: "text-amber-700 bg-amber-50 border-amber-200",
    REDEEM_SHELLS: "text-[#E53935] bg-red-50 border-red-100",
    AWARD_REWARD: "text-yellow-700 bg-yellow-50 border-yellow-200",
  };

  return (
    <Card className={isBlockchainView ? "border-green-200 bg-green-50/10 shadow-sm" : ""}>
      {!isBlockchainView && (
        <CardHeader>
          <CardTitle className="text-lg">📜 Recent Transactions</CardTitle>
        </CardHeader>
      )}
      <CardContent className={isBlockchainView ? "p-0" : ""}>
        {transactions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">💳</div>
            <p>No transactions yet</p>
          </div>
        ) : (
          <ScrollArea className={isBlockchainView ? "h-[400px]" : "h-[300px]"}>
            <div className={`space-y-3 ${isBlockchainView ? "p-4" : ""}`}>
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className={`p-3 rounded-lg border-2 transition-colors ${isBlockchainView
                    ? "bg-white border-green-100 hover:border-green-300"
                    : "bg-gradient-to-r from-gray-50 to-white"
                    }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="text-2xl">{transactionIcons[tx.type] || "💰"}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={`${transactionColors[tx.type] || ""} text-[10px] py-0 h-5`}>
                            {tx.type.replace(/_/g, " ")}
                          </Badge>
                          {isBlockchainView && (
                            <Badge className="bg-green-100 text-green-700 border-green-200 text-[10px] py-0 h-5 gap-1">
                              <ShieldCheck className="h-2.5 w-2.5" />
                              VERIFIED
                            </Badge>
                          )}
                        </div>
                        {tx.note && (
                          <p className="text-sm text-gray-700 font-medium">{tx.note}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-[10px] text-gray-500">
                            {new Date(tx.created_at).toLocaleDateString()} at{" "}
                            {new Date(tx.created_at).toLocaleTimeString()}
                          </p>
                          {isBlockchainView && tx.tx_hash && (
                            <a
                              href={BlockchainService.getVerificationUrl(tx.tx_hash)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-blue-600 flex items-center gap-0.5 hover:underline"
                            >
                              Tx: {tx.tx_hash.substring(0, 10)}... <ExternalLink className="h-2 w-2" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${tx.type.includes("CREDIT") || tx.type.includes("IN") || tx.type.includes("AWARD") ? "text-green-600" : "text-red-600"}`}>
                        {tx.type.includes("CREDIT") || tx.type.includes("IN") || tx.type.includes("AWARD") ? "+" : "-"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </div>
                      {!isBlockchainView && (
                        <div className="text-[10px] text-gray-400 font-mono">
                          Bal: {formatCurrency(tx.balance_after)}
                        </div>
                      )}
                      {isBlockchainView && (
                        <div className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">
                          On-Chain Confirmed
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
