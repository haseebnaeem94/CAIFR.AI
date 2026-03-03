import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic, Activity, ArrowLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Vapi from "@vapi-ai/web";

// Initialize Vapi with the provided Public Key
const vapi = new Vapi("34936f11-d4f0-4253-abb5-b64967b49a0a");

const TalkToAIPage = () => {
    const [status, setStatus] = useState<"disconnected" | "connecting" | "listening" | "speaking">("disconnected");
    const navigate = useNavigate();

    useEffect(() => {
        // Setup Vapi event listeners
        vapi.on("call-start", () => setStatus(prev => prev === "disconnected" ? prev : "listening"));
        vapi.on("speech-start", () => setStatus(prev => prev === "disconnected" ? prev : "speaking"));
        vapi.on("speech-end", () => setStatus(prev => prev === "disconnected" ? prev : "listening"));
        vapi.on("call-end", () => setStatus("disconnected"));
        vapi.on("error", (e) => {
            console.error("Vapi error:", e);
            setStatus("disconnected");
        });

        // Cleanup on unmount
        return () => {
            vapi.removeAllListeners();
            vapi.stop();
        };
    }, []);

    const handleStartCall = async () => {
        setStatus("connecting");
        try {
            // Start the call with the provided Assistant ID and override for a restaurant scenario
            await vapi.start("a9438e29-a788-4c49-8175-de1dc03a8cb0", {
                firstMessage: "Welcome to Biznex Restaurant! How can I help you with your order or reservation today?",
                model: {
                    provider: "openai",
                    model: "gpt-4o-mini",
                    messages: [
                        {
                            role: "system",
                            content: `You are a helpful, polite, and professional AI voice assistant for a restaurant called Biznex Restaurant. 
Your primary goal is to help customers place orders, make table reservations, and answer general questions about the menu or opening hours.
- Keep your responses short, conversational, and natural. Do not speak in long paragraphs.
- If a customer wants to make a reservation, ask for the date, time, and party size.
- If a customer wants to order, ask what they would like and confirm the order before finishing.
- Be warm and welcoming.`
                        }
                    ]
                }
            });
        } catch (error) {
            console.error("Failed to start call:", error);
            setStatus("disconnected");
        }
    };

    const handleEndCall = () => {
        vapi.stop();
        navigate("/");
    };

    const handleHangUp = () => {
        vapi.stop();
        setStatus("disconnected");
    }

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
            {/* Dynamic Glow Background */}
            <div
                className={`absolute inset-0 opacity-10 transition-colors duration-1000 ${status === "listening" ? "bg-primary" : "bg-accent"
                    }`}
            />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

            {/* Back Button */}
            <div className="absolute top-6 left-6 z-20">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="rounded-full hover:bg-white/10">
                    <ArrowLeft className="h-6 w-6" />
                </Button>
            </div>

            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative w-full max-w-lg z-10"
            >
                <div className="flex flex-col items-center justify-center p-10 min-h-[500px]">

                    {/* Header ID */}
                    <div className="flex items-center gap-3 mb-16 glass px-6 py-2 rounded-full border border-white/10">
                        <div className={`h-2 w-2 rounded-full ${status !== "disconnected" ? "bg-primary animate-pulse" : "bg-muted"}`} />
                        <span className="text-sm font-medium text-foreground tracking-widest uppercase">Biznex.AI Agent</span>
                    </div>

                    {/* Status Graphic */}
                    <div className="relative mb-16 flex h-48 w-48 items-center justify-center">
                        {status !== "disconnected" && (
                            <>
                                {/* Outer Ring */}
                                <motion.div
                                    animate={{
                                        scale: status === "connecting" ? [1, 1.1, 1] : status === "speaking" ? [1, 1.25, 1] : 1,
                                        opacity: status === "listening" ? 0.3 : 0.8,
                                    }}
                                    transition={{ repeat: Infinity, duration: status === "speaking" ? 1.5 : 2.5, ease: "easeInOut" }}
                                    className={`absolute inset-0 rounded-full border border-white/20 ${status === "speaking" ? "border-accent/50 border-dashed" : "border-primary/30"
                                        }`}
                                />
                                <motion.div
                                    animate={{
                                        scale: status === "connecting" ? [1, 1.2, 1] : status === "speaking" ? [1, 1.4, 1] : 1,
                                        opacity: status === "listening" ? 0.1 : 0.4,
                                    }}
                                    transition={{ repeat: Infinity, duration: status === "speaking" ? 1.5 : 2.5, ease: "easeInOut", delay: 0.2 }}
                                    className={`absolute inset-[-20px] rounded-full border border-white/10`}
                                />
                            </>
                        )}

                        {/* Inner Circle / Element */}
                        <div
                            className={`relative flex h-32 w-32 items-center justify-center rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-colors duration-700 ${status === "listening" ? "bg-primary text-primary-foreground" : status === "speaking" ? "bg-accent/20 text-accent backdrop-blur-md border border-accent/30" : "bg-secondary text-muted-foreground border border-white/5"
                                }`}
                        >
                            {status === "listening" ? (
                                <Mic className="h-12 w-12 animate-pulse" />
                            ) : status === "speaking" ? (
                                <Activity className="h-12 w-12 animate-pulse" />
                            ) : status === "connecting" ? (
                                <div className="h-4 w-4 rounded-full bg-primary animate-bounce" />
                            ) : (
                                <Phone className="h-12 w-12" />
                            )}
                        </div>
                    </div>

                    {/* Status Text */}
                    <div className="text-center z-10 mb-16 h-20">
                        <h1 className="mb-4 text-4xl font-bold font-display text-foreground capitalize tracking-tight">
                            {status === "disconnected" ? "Ready to call" : `${status}...`}
                        </h1>
                        <p className="text-lg text-muted-foreground font-light px-4">
                            {status === "connecting"
                                ? "Establishing secure connection with AI..."
                                : status === "listening"
                                    ? "Go ahead, I'm listening"
                                    : status === "speaking"
                                        ? "AI is speaking" : "Tap the button below to start the conversation"}
                        </p>
                    </div>

                    {/* Actions */}
                    {status === "disconnected" ? (
                        <Button
                            size="lg"
                            className="w-full max-w-xs rounded-full py-6 text-lg tracking-wide glow-shadow"
                            onClick={handleStartCall}
                        >
                            Start Call
                        </Button>
                    ) : (
                        <Button
                            variant="destructive"
                            size="lg"
                            className="w-full max-w-xs rounded-full py-6 text-lg tracking-wide hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
                            onClick={handleHangUp}
                        >
                            End Call
                        </Button>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default TalkToAIPage;
