import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import LocationHeader from "@/components/LocationHeader";
import SmartInsights from "@/components/SmartInsights";
import NewsImpact from "@/components/NewsImpact";
import PriceTracker from "@/components/PriceTracker";
import ServiceAvailability from "@/components/ServiceAvailability";
import DemandTrends from "@/components/DemandTrends";
import PanicMeter from "@/components/PanicMeter";
import AlertsSection from "@/components/AlertsSection";
import { Skeleton } from "@/components/ui/skeleton";

const API = import.meta.env.VITE_API_URL || "http://localhost:5005/api";

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const navigate = useNavigate();

    const userId = localStorage.getItem("crisis_user_id");

    const fetchDashboard = useCallback(async (forceRefresh = false) => {
        if (!userId) {
            navigate("/");
            return;
        }
        try {
            const endpoint = forceRefresh
                ? `${API}/dashboard/refresh/${userId}`
                : `${API}/dashboard/${userId}`;
            const method = forceRefresh ? "post" : "get";
            const res = await axios[method](endpoint);
            setData(res.data);
        } catch (err) {
            if (err.response?.status === 404) {
                localStorage.removeItem("crisis_user_id");
                navigate("/");
                return;
            }
            toast.error("Failed to load dashboard data");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [userId, navigate]);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    const handleRefresh = () => {
        setRefreshing(true);
        toast.info("Refreshing data...");
        fetchDashboard(true);
    };

    const handleToggleNotifications = async (enabled) => {
        try {
            await axios.patch(`${API}/users/${userId}/notifications`, { enabled });
            setData((prev) => ({
                ...prev,
                user: { ...prev.user, notifications_enabled: enabled },
            }));
            toast.success(enabled ? "Notifications enabled" : "Notifications disabled");
        } catch {
            toast.error("Failed to update notification settings");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background" data-testid="dashboard-loading">
                <div className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/80 border-b border-border px-6 py-4">
                    <Skeleton className="h-6 w-48 rounded-none" />
                </div>
                <div className="p-6 sm:p-8 lg:p-12 space-y-6">
                    <Skeleton className="h-32 w-full rounded-none" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <Skeleton key={i} className="h-48 rounded-none" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const analysis = data?.analysis;
    const news = data?.news || [];
    const location = data?.location || {};
    const user = data?.user || {};

    return (
        <div className="min-h-screen bg-background" data-testid="dashboard-page">
            <div
                className="noise-overlay fixed inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage:
                        "url('https://images.pexels.com/photos/978487/pexels-photo-978487.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')",
                    backgroundSize: "cover"
                }}
            />

            <LocationHeader
                location={location}
                summary={analysis?.situation_summary}
                onRefresh={handleRefresh}
                refreshing={refreshing}
                notificationsEnabled={user.notifications_enabled}
                onToggleNotifications={handleToggleNotifications}
                updatedAt={data?.updated_at}
            />

            <main className="relative z-10 p-4 sm:p-6 lg:p-10 space-y-4 lg:space-y-6 max-w-[1600px] mx-auto">
                {/* Row 1: Smart Insights + Panic */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
                    <div className="lg:col-span-3 animate-fade-in-up stagger-1">
                        <SmartInsights insight={analysis?.smart_insight} />
                    </div>
                    <div className="animate-fade-in-up stagger-2">
                        <PanicMeter
                            level={analysis?.panic_level}
                            reason={analysis?.panic_reason}
                        />
                    </div>
                </div>

                {/* Row 2: Price Tracker + Alerts */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
                    <div className="lg:col-span-3 animate-fade-in-up stagger-3">
                        <PriceTracker priceData={analysis?.price_analysis} />
                    </div>
                    <div className="animate-fade-in-up stagger-4">
                        <AlertsSection alerts={analysis?.alerts} />
                    </div>
                </div>

                {/* Row 3: News + Services + Demand */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    <div className="animate-fade-in-up stagger-5">
                        <NewsImpact articles={news} />
                    </div>
                    <div className="animate-fade-in-up stagger-6">
                        <ServiceAvailability services={analysis?.services} />
                    </div>
                    <div className="animate-fade-in-up stagger-7">
                        <DemandTrends trends={analysis?.demand_trends} />
                    </div>
                </div>
            </main>
        </div>
    );
}
