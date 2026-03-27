import React from 'react';
import { MapPin, RefreshCw, Bell, BellOff, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTheme } from "@/contexts/ThemeContext";

export default function LocationHeader({
    location,
    summary,
    onRefresh,
    refreshing,
    notificationsEnabled,
    onToggleNotifications,
    updatedAt,
}) {
    const { theme, toggleTheme } = useTheme();
    const city = location?.city || "Unknown";
    const state = location?.state || "";
    const country = location?.country || "";
    const locationStr = [city, state, country].filter(Boolean).join(", ");

    const timeAgo = updatedAt
        ? getTimeAgo(new Date(updatedAt))
        : "";

    return (
        <header
            className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/80 border-b border-border"
            data-testid="location-header"
        >
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between gap-4">
                {/* Left: Location */}
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 border border-border flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-[#007AFF]" />
                    </div>
                    <div className="min-w-0">
                        <div className="flex items-center gap-2">
                            <h2
                                className="text-sm font-semibold truncate"
                                data-testid="header-location-text"
                            >
                                {locationStr}
                            </h2>
                            {timeAgo && (
                                <span className="text-xs font-mono text-muted-foreground hidden sm:inline">
                                    {timeAgo}
                                </span>
                            )}
                        </div>
                        {summary && (
                            <p
                                className="text-xs text-muted-foreground truncate max-w-md"
                                data-testid="header-situation-summary"
                            >
                                {summary}
                            </p>
                        )}
                    </div>
                </div>

                {/* Right: Controls */}
                <div className="flex items-center gap-2 shrink-0">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="flex items-center gap-2">
                                    {notificationsEnabled ? (
                                        <Bell className="h-4 w-4 text-muted-foreground" />
                                    ) : (
                                        <BellOff className="h-4 w-4 text-muted-foreground" />
                                    )}
                                    <Switch
                                        checked={notificationsEnabled}
                                        onCheckedChange={onToggleNotifications}
                                        data-testid="notification-toggle-switch"
                                    />
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="text-xs">
                                    {notificationsEnabled
                                        ? "Notifications on"
                                        : "Notifications off"}
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="h-8 w-8 rounded-none border border-border"
                        data-testid="theme-toggle-switch"
                    >
                        {theme === "dark" ? (
                            <Sun className="h-4 w-4" />
                        ) : (
                            <Moon className="h-4 w-4" />
                        )}
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onRefresh}
                        disabled={refreshing}
                        className="h-8 w-8 rounded-none border border-border"
                        data-testid="refresh-data-btn"
                    >
                        <RefreshCw
                            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                        />
                    </Button>
                </div>
            </div>
        </header>
    );
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
}
