import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, ArrowRight, Shield, Radio, CheckCircle2, Zap } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

// Fixed process.env for Vite
const API = import.meta.env.VITE_API_URL || "http://localhost:5005/api";

export default function Landing() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState("email");
    const [userId, setUserId] = useState(null);
    const navigate = useNavigate();

    const existingUserId = localStorage.getItem("crisis_user_id");

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        if (!email || !email.includes("@")) {
            toast.error("Please enter a valid email");
            return;
        }
        setLoading(true);
        try {
            const res = await axios.post(`${API}/users`, { email });
            const uid = res.data.id;
            setUserId(uid);
            localStorage.setItem("crisis_user_id", uid);
            localStorage.setItem("crisis_email", email);
            setStep("location");
            toast.success("Email registered");
        } catch {
            toast.error("Registration failed. Try again.");
        } finally {
            setLoading(false);
        }
    };

    const requestLocation = () => {
        setLoading(true);
        if (!navigator.geolocation) {
            toast.error("Geolocation not supported");
            skipLocation();
            return;
        }
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                try {
                    const { latitude, longitude } = pos.coords;
                    const geoRes = await axios.get(
                        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
                    );
                    const location = {
                        city: geoRes.data.city || geoRes.data.locality || "",
                        state: geoRes.data.principalSubdivision || "",
                        country: geoRes.data.countryName || "",
                        lat: latitude,
                        lon: longitude,
                    };
                    await axios.patch(`${API}/users/${userId}/location`, location);
                    localStorage.setItem("crisis_location", JSON.stringify(location));
                    toast.success(`Location: ${location.city}, ${location.state}`);
                    navigate("/dashboard");
                } catch {
                    toast.error("Could not resolve location. Using defaults.");
                    skipLocation();
                }
            },
            () => {
                toast.error("Location denied. Using defaults.");
                skipLocation();
            },
            { timeout: 10000 }
        );
    };

    const skipLocation = async () => {
        const fallback = {
            city: "Mumbai",
            state: "Maharashtra",
            country: "India",
            lat: 19.076,
            lon: 72.8777,
        };
        try {
            if (userId) {
                await axios.patch(`${API}/users/${userId}/location`, fallback);
            }
            localStorage.setItem("crisis_location", JSON.stringify(fallback));
        } catch { }
        navigate("/dashboard");
    };

    return (
        <div className="bg-background min-h-screen overflow-y-auto w-full">
            {/* HERO SECTION */}
            <section className="relative min-h-screen flex items-center p-6 border-b border-border/40 overflow-hidden">
                <div
                    className="noise-overlay absolute inset-0 opacity-[0.15] z-0"
                    style={{
                        backgroundImage: "url('https://images.pexels.com/photos/978487/pexels-photo-978487.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')",
                        backgroundSize: 'cover'
                    }}
                />

                <div className="w-full max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 lg:gap-24 items-center mt-12 md:mt-0">
                    {/* Left: Hero Copy */}
                    <div className="text-left animate-fade-in-up">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 border border-border flex items-center justify-center bg-card/50 backdrop-blur-sm">
                                <Radio className="h-4 w-4 text-[#FF3B30] animate-pulse" />
                            </div>
                            <span
                                className="text-xs uppercase tracking-[0.2em] font-mono text-muted-foreground"
                                data-testid="landing-overline"
                            >
                                Crisis Intelligence
                            </span>
                        </div>
                        <h1
                            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] mb-6"
                            data-testid="landing-title"
                        >
                            Know What's
                            <br />
                            Happening
                            <br />
                            <span className="text-[#FF3B30]">Around You</span>
                        </h1>
                        <p
                            className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md mb-8"
                            data-testid="landing-description"
                        >
                            Real-time intelligence on how global conflict events actively affect your daily life
                            — localizing supply chains, panic demands, and active fuel pricing through native algorithms.
                        </p>

                        <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground border-l-2 border-[#FF3B30] pl-4">
                            <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> 100% Private</span>
                            <span className="flex items-center gap-1"><Zap className="w-4 h-4" /> Live Data</span>
                        </div>
                    </div>

                    {/* Right: Registration/Location Card */}
                    <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                        {/* Glow effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#FF3B30]/20 to-blue-500/20 blur-2xl opacity-50 z-0"></div>

                        <div className="bg-card/80 backdrop-blur-xl p-8 border border-border shadow-2xl relative z-10">

                            {/* Email Step */}
                            {step === "email" && (
                                <form
                                    onSubmit={handleEmailSubmit}
                                    className="space-y-5"
                                    data-testid="email-form"
                                >
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">Access Dashboard</h3>
                                        <p className="text-sm text-muted-foreground mb-6">Enter your email to connect securely.</p>

                                        <label className="text-xs uppercase tracking-[0.2em] font-mono text-muted-foreground mb-2 block">
                                            Your Email
                                        </label>
                                        <Input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            className="h-12 bg-background/50 border-border rounded-none font-mono text-sm focus-visible:ring-1 focus-visible:ring-[#FF3B30]"
                                            data-testid="email-input"
                                            required
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full h-12 rounded-none bg-foreground text-background hover:bg-foreground/90 font-medium transition-all"
                                        data-testid="email-submit-btn"
                                    >
                                        {loading ? "Registering..." : "Connect Now"}
                                        {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                                    </Button>

                                    {existingUserId && (
                                        <button
                                            onClick={() => navigate("/dashboard")}
                                            className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-1"
                                            data-testid="go-to-dashboard-btn"
                                            type="button"
                                        >
                                            Already registered? Go to Dashboard
                                            <ArrowRight className="h-3 w-3" />
                                        </button>
                                    )}
                                </form>
                            )}

                            {/* Location Step */}
                            {step === "location" && (
                                <div className="space-y-4 animate-fade-in-up" data-testid="location-step">
                                    <div className="text-center space-y-5 py-2">
                                        <div className="w-16 h-16 mx-auto border border-border flex items-center justify-center bg-background/50">
                                            <MapPin className="h-8 w-8 text-[#007AFF]" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">
                                                Enable Location
                                            </h3>
                                            <p className="text-sm text-muted-foreground px-4">
                                                We need your location to isolate global crisis data specifically to your city.
                                            </p>
                                        </div>
                                        <Button
                                            onClick={requestLocation}
                                            disabled={loading}
                                            className="w-full h-12 rounded-none bg-[#007AFF] text-white hover:bg-[#007AFF]/90 font-medium"
                                            data-testid="enable-location-btn"
                                        >
                                            {loading ? "Detecting..." : "Allow Location Access"}
                                            <MapPin className="ml-2 h-4 w-4" />
                                        </Button>
                                        <button
                                            onClick={skipLocation}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                            data-testid="skip-location-btn"
                                            type="button"
                                        >
                                            Skip — use default (Mumbai, India)
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3-STEP EXPLANATION SECTION */}
            <section className="py-24 px-6 max-w-6xl mx-auto border-t border-border/20 bg-background">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 uppercase">How It Works</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        Our intelligence engine isolates real-time global news vectors to accurately predict local supply chain disruptions and prices before they hit your neighborhood.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden md:block absolute top-[24px] left-[15%] right-[15%] h-[1px] bg-border z-0 border-dashed border-t-2" />

                    {/* Step 1 */}
                    <div className="relative z-10 flex flex-col items-center text-center p-6 bg-background rounded-lg hover:bg-card/20 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center mb-6 shadow-lg shadow-black/50">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 tracking-tight">1. Secure Registration</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Log in with a secure email. No passwords required, no third-party spam, and your analytical requests stay completely within your local browser vault.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative z-10 flex flex-col items-center text-center p-6 bg-background rounded-lg hover:bg-card/20 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center mb-6 shadow-lg shadow-black/50">
                            <MapPin className="w-5 h-5 text-[#007AFF]" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 tracking-tight">2. Hyper-Localize</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Grant strict location access so our tracking algorithms can narrow massive international news down to your exact local city boundaries.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative z-10 flex flex-col items-center text-center p-6 bg-background rounded-lg hover:bg-card/20 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center mb-6 shadow-lg shadow-black/50 overflow-hidden">
                            <Zap className="w-5 h-5 text-[#FF3B30] relative z-10" />
                            <div className="absolute inset-0 bg-[#FF3B30]/10 animate-pulse"></div>
                        </div>
                        <h3 className="text-xl font-bold mb-3 tracking-tight">3. Live Intelligence</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Access your customized dashboard. Watch native analytical engines synthesize distress panic scores and live fuel price trajectories instantly based purely on real news streams.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
