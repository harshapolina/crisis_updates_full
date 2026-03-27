import { Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LEVEL_CONFIG = {
    Low: {
        color: "#34C759",
        bg: "bg-[#34C759]/10",
        border: "border-[#34C759]/20",
        width: "33%",
        label: "LOW",
    },
    Medium: {
        color: "#FFCC00",
        bg: "bg-[#FFCC00]/10",
        border: "border-[#FFCC00]/20",
        width: "66%",
        label: "MEDIUM",
    },
    High: {
        color: "#FF3B30",
        bg: "bg-[#FF3B30]/10",
        border: "border-[#FF3B30]/20",
        width: "100%",
        label: "HIGH",
        pulse: true,
    },
};

export default function PanicMeter({ level, reason }) {
    const config = LEVEL_CONFIG[level] || LEVEL_CONFIG.Low;

    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="panic-meter-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4" style={{ color: config.color }} />
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        Panic Level
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {level ? (
                    <>
                        {/* Level Badge */}
                        <div className="flex items-center gap-3">
                            <span
                                className={`text-3xl font-mono font-bold metric-value ${config.pulse ? "panic-high" : ""
                                    }`}
                                style={{ color: config.color }}
                                data-testid="panic-level-value"
                            >
                                {config.label}
                            </span>
                        </div>

                        {/* Bar */}
                        <div className="w-full h-2 bg-muted overflow-hidden">
                            <div
                                className="h-full transition-all duration-1000 ease-out"
                                style={{
                                    width: config.width,
                                    backgroundColor: config.color,
                                }}
                                data-testid="panic-level-bar"
                            />
                        </div>

                        {/* Reason */}
                        {reason && (
                            <p
                                className="text-xs text-muted-foreground leading-relaxed"
                                data-testid="panic-reason-text"
                            >
                                {reason}
                            </p>
                        )}

                        {/* Scale */}
                        <div className="flex justify-between text-xs font-mono text-muted-foreground">
                            <span>Low</span>
                            <span>Medium</span>
                            <span>High</span>
                        </div>
                    </>
                ) : (
                    <p className="text-sm text-muted-foreground" data-testid="panic-empty">
                        Panic data not available
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
