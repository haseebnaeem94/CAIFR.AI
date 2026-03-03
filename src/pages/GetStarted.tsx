import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Building, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";

const GetStarted = () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        restaurant: "",
    });
    const [time, setTime] = useState<string>("10:00 AM");
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date) {
            toast({
                title: "Please select a date",
                description: "A meeting date is required to proceed.",
                variant: "destructive",
            });
            return;
        }

        setIsLoading(true);

        // Mock API Call
        setTimeout(() => {
            setIsLoading(false);
            toast({
                title: "Request Sent!",
                description: `Thanks ${formData.name}. We'll meet on ${date.toLocaleDateString()} at ${time}.`,
            });
            setTimeout(() => navigate("/"), 2000);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center py-12 px-4 md:px-8">
            {/* Background glowing orbs */}
            <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/20 rounded-full blur-[150px] pointer-events-none" />

            <div className="w-full max-w-6xl relative z-10 flex flex-col gap-8">
                <Link
                    to="/"
                    className="self-start flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>Back to Home</span>
                </Link>

                <div className="text-center mb-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4"
                    >
                        Let's <span className="gradient-text">Get Started</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    >
                        Tell us a bit about yourself and schedule a time to meet with our onboarding team.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
                >
                    {/* Form Section */}
                    <div className="glass p-8 rounded-3xl border border-white/10 w-full">
                        <h2 className="text-2xl font-display font-semibold mb-6">Your Details</h2>
                        <form id="onboarding-form" onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-foreground">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                    <input
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="John Doe"
                                        className="w-full bg-background/50 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-foreground">
                                    Work Email
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="john@company.com"
                                        className="w-full bg-background/50 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="restaurant" className="text-sm font-medium text-foreground">
                                    Restaurant Name
                                </label>
                                <div className="relative">
                                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                    <input
                                        id="restaurant"
                                        name="restaurant"
                                        required
                                        value={formData.restaurant}
                                        onChange={handleInputChange}
                                        placeholder="Joe's Pizza"
                                        className="w-full bg-background/50 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    />
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Calendar Section */}
                    <div className="glass p-8 rounded-3xl border border-white/10 w-full flex flex-col h-full">
                        <h2 className="text-2xl font-display font-semibold mb-2">Schedule Meeting</h2>
                        <p className="text-sm text-muted-foreground mb-6">Pick a date that works for you.</p>

                        <div className="flex-1 flex justify-center items-center bg-background/30 rounded-xl border border-white/5 p-4">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="rounded-md"
                                disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                            />
                        </div>

                        <div className="mt-6 space-y-3">
                            <label className="text-sm font-medium text-foreground">Select Time</label>
                            <div className="grid grid-cols-3 gap-2">
                                {["10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"].map((t) => (
                                    <Button
                                        key={t}
                                        type="button"
                                        variant={time === t ? "default" : "outline"}
                                        className={time === t ? "glow-shadow" : "border-white/10 text-muted-foreground hover:text-foreground"}
                                        onClick={() => setTime(t)}
                                    >
                                        {t}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10">
                            <Button
                                type="submit"
                                form="onboarding-form"
                                size="lg"
                                className="w-full glow-shadow py-6 text-lg"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex justify-center items-center gap-3">
                                        <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                                        <span>Confirming...</span>
                                    </div>
                                ) : (
                                    "Complete Setup"
                                )}
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default GetStarted;
