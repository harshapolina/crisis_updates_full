import { BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DEMAND_STYLES = {
    High: "bg-[#FFCC00]/10 text-[#FFCC00] border-[#FFCC00]/20",
    "Sold Out": "bg-[#FF3B30]/10 text-[#FF3B30] border-[#FF3B30]/20",
    Normal: "bg-[#34C759]/10 text-[#34C759] border-[#34C759]/20",
};

export default function DemandTrends({ trends }) {
    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="demand-trends-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-[#FFCC00]" />
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        Demand Trends
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                {trends && trends.length > 0 ? (
                    <div className="space-y-3">
                        {trends.map((item, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between border border-border p-3"
                                data-testid={`demand-${i}`}
                            >
                                <div className="min-w-0">
                                    <p className="text-sm font-medium">{item.product}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {item.reason}
                                    </p>
                                </div>
                                <span
                                    className={`text-xs uppercase tracking-wider font-mono px-2 py-1 border shrink-0 ${DEMAND_STYLES[item.demand] || DEMAND_STYLES.Normal
                                        }`}
                                    data-testid={`demand-${i}-level`}
                                >
                                    {item.demand}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground" data-testid="demand-empty">
                        Demand data not available
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
