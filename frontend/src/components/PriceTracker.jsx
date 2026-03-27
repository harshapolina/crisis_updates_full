import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const FUEL_COLORS = {
    lpg: "#FFCC00",
    petrol: "#007AFF",
    diesel: "#34C759",
};

export default function PriceTracker({ priceData }) {
    if (!priceData) {
        return (
            <Card
                className="border-border rounded-none bg-card dashboard-card h-full"
                data-testid="price-tracker-widget"
            >
                <CardHeader className="pb-3">
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        Price Tracking
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground" data-testid="price-empty">
                        Price data not available
                    </p>
                </CardContent>
            </Card>
        );
    }

    const currency = priceData.currency || "INR";
    const history = priceData.price_history || [];

    return (
        <Card
            className="border-border rounded-none bg-card dashboard-card h-full"
            data-testid="price-tracker-widget"
        >
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-muted-foreground">
                        Price Tracking
                    </CardTitle>
                    <span className="text-xs font-mono text-muted-foreground">
                        {currency}
                    </span>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Price Cards */}
                <div className="grid grid-cols-3 gap-3">
                    <PriceCard
                        label="LPG"
                        price={priceData.lpg?.current_price}
                        change={priceData.lpg?.change_percent}
                        trend={priceData.lpg?.trend}
                        color={FUEL_COLORS.lpg}
                        currency={currency}
                        testId="price-lpg"
                    />
                    <PriceCard
                        label="Petrol"
                        price={priceData.petrol?.current_price}
                        change={priceData.petrol?.change_percent}
                        trend={priceData.petrol?.trend}
                        color={FUEL_COLORS.petrol}
                        currency={currency}
                        testId="price-petrol"
                    />
                    <PriceCard
                        label="Diesel"
                        price={priceData.diesel?.current_price}
                        change={priceData.diesel?.change_percent}
                        trend={priceData.diesel?.trend}
                        color={FUEL_COLORS.diesel}
                        currency={currency}
                        testId="price-diesel"
                    />
                </div>

                {/* Chart */}
                {history.length > 0 && (
                    <Tabs defaultValue="all" className="w-full">
                        <TabsList className="rounded-none bg-muted h-8">
                            <TabsTrigger value="all" className="rounded-none text-xs font-mono">
                                All
                            </TabsTrigger>
                            <TabsTrigger value="lpg" className="rounded-none text-xs font-mono">
                                LPG
                            </TabsTrigger>
                            <TabsTrigger value="petrol" className="rounded-none text-xs font-mono">
                                Petrol
                            </TabsTrigger>
                            <TabsTrigger value="diesel" className="rounded-none text-xs font-mono">
                                Diesel
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="all" className="mt-3">
                            <PriceChart data={history} lines={["lpg", "petrol", "diesel"]} />
                        </TabsContent>
                        <TabsContent value="lpg" className="mt-3">
                            <PriceChart data={history} lines={["lpg"]} />
                        </TabsContent>
                        <TabsContent value="petrol" className="mt-3">
                            <PriceChart data={history} lines={["petrol"]} />
                        </TabsContent>
                        <TabsContent value="diesel" className="mt-3">
                            <PriceChart data={history} lines={["diesel"]} />
                        </TabsContent>
                    </Tabs>
                )}
            </CardContent>
        </Card>
    );
}

function PriceCard({ label, price, change, trend, color, currency, testId }) {
    const TrendIcon =
        trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
    const trendColor =
        trend === "up"
            ? "text-[#FF3B30]"
            : trend === "down"
                ? "text-[#34C759]"
                : "text-muted-foreground";

    return (
        <div
            className="border border-border p-3 space-y-1"
            data-testid={testId}
        >
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {label}
            </p>
            <p className="metric-value text-xl font-bold" style={{ color }}>
                {price != null ? `${price}` : "N/A"}
            </p>
            {change != null && (
                <div className={`flex items-center gap-1 ${trendColor}`}>
                    <TrendIcon className="h-3 w-3" />
                    <span className="text-xs font-mono">
                        {change > 0 ? "+" : ""}
                        {change}%
                    </span>
                </div>
            )}
        </div>
    );
}

function PriceChart({ data, lines }) {
    return (
        <div className="h-[200px] w-full" data-testid="price-chart">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="hsl(0 0% 20%)"
                        vertical={false}
                    />
                    <XAxis
                        dataKey="time"
                        tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "hsl(0 0% 64%)" }}
                        axisLine={{ stroke: "hsl(0 0% 20%)" }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "hsl(0 0% 64%)" }}
                        axisLine={false}
                        tickLine={false}
                        width={50}
                    />
                    <Tooltip
                        contentStyle={{
                            background: "hsl(0 0% 4%)",
                            border: "1px solid hsl(0 0% 14%)",
                            borderRadius: 0,
                            fontSize: 12,
                            fontFamily: "IBM Plex Mono",
                        }}
                        labelStyle={{ color: "hsl(0 0% 64%)" }}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: 11, fontFamily: "IBM Plex Mono" }}
                    />
                    {lines.includes("lpg") && (
                        <Line
                            type="monotone"
                            dataKey="lpg"
                            stroke={FUEL_COLORS.lpg}
                            strokeWidth={2}
                            dot={false}
                            name="LPG"
                        />
                    )}
                    {lines.includes("petrol") && (
                        <Line
                            type="monotone"
                            dataKey="petrol"
                            stroke={FUEL_COLORS.petrol}
                            strokeWidth={2}
                            dot={false}
                            name="Petrol"
                        />
                    )}
                    {lines.includes("diesel") && (
                        <Line
                            type="monotone"
                            dataKey="diesel"
                            stroke={FUEL_COLORS.diesel}
                            strokeWidth={2}
                            dot={false}
                            name="Diesel"
                        />
                    )}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
