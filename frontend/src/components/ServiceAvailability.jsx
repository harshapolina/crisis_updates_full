import { Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STATUS_STYLES = {
    Active: "bg-[#34C759]/10 text-[#34C759] border-[#34C759]/20",
    Limited: "bg-[#FFCC00]/10 text-[#FFCC00] border-[#FFCC00]/20",
    Stopped: "bg-[#FF3B30]/10 text-[#FF3B30] border-[#FF3B30]/20",
};

export default function ServiceAvailability({ services }) {
    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="service-availability-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-[#34C759]" />
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        Service Availability
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                {services && services.length > 0 ? (
                    <div className="space-y-3">
                        {services.map((service, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between border border-border p-3"
                                data-testid={`service-${i}`}
                            >
                                <div className="min-w-0">
                                    <p className="text-sm font-medium">{service.name}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {service.note}
                                    </p>
                                </div>
                                <span
                                    className={`text-xs uppercase tracking-wider font-mono px-2 py-1 border ${STATUS_STYLES[service.status] || STATUS_STYLES.Active
                                        }`}
                                    data-testid={`service-${i}-status`}
                                >
                                    {service.status}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground" data-testid="services-empty">
                        Service data not available
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
