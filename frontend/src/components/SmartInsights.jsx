import { Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SmartInsights({ insight }) {
    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="smart-insights-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-[#FFCC00]" />
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        AI Intelligence Summary
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                {insight ? (
                    <p
                        className="text-base sm:text-lg leading-relaxed"
                        data-testid="smart-insight-text"
                    >
                        {insight}
                    </p>
                ) : (
                    <p className="text-muted-foreground text-sm" data-testid="smart-insight-empty">
                        Data not available. Refresh to generate AI insights.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
