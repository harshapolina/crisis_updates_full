import { AlertTriangle, Info, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SEVERITY_CONFIG = {
    critical: {
        icon: ShieldAlert,
        style: "border-[#FF3B30]/30 bg-[#FF3B30]/5",
        iconColor: "text-[#FF3B30]",
        label: "CRITICAL",
    },
    warning: {
        icon: AlertTriangle,
        style: "border-[#FFCC00]/30 bg-[#FFCC00]/5",
        iconColor: "text-[#FFCC00]",
        label: "WARNING",
    },
    info: {
        icon: Info,
        style: "border-[#007AFF]/30 bg-[#007AFF]/5",
        iconColor: "text-[#007AFF]",
        label: "INFO",
    },
};

export default function AlertsSection({ alerts }) {
    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="alerts-section-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-[#FF3B30]" />
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        Alerts
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                {alerts && alerts.length > 0 ? (
                    <div className="h-[280px] px-6 pb-6 overflow-y-auto">
                        <div className="space-y-2">
                            {alerts.map((alert, i) => {
                                const config =
                                    SEVERITY_CONFIG[alert.severity] || SEVERITY_CONFIG.info;
                                const Icon = config.icon;
                                return (
                                    <div
                                        key={i}
                                        className={`border p-3 flex items-start gap-3 ${config.style}`}
                                        data-testid={`alert-${i}`}
                                    >
                                        <Icon
                                            className={`h-4 w-4 shrink-0 mt-0.5 ${config.iconColor}`}
                                        />
                                        <div className="min-w-0">
                                            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                                {config.label}
                                            </span>
                                            <p className="text-sm mt-0.5">{alert.message}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="px-6 pb-6">
                        <p className="text-sm text-muted-foreground" data-testid="alerts-empty">
                            No active alerts
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
