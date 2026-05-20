import { Head } from '@inertiajs/react';
import { 
    BookOpen, Heart, Calendar, Award, CheckCircle2, 
    Sparkles, Shield, User, HelpCircle, Activity, Info 
} from 'lucide-react';

export default function Docs() {
    return (
        <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8 text-neobrutal-dark">
            <Head title="Documentation" />

            {/* Header section */}
            <div className="bg-pastel-yellow dark:bg-card border-4 border-neobrutal-dark p-8 rounded-3xl shadow-nb-giant relative overflow-hidden transition-colors">
                <div className="relative z-10 space-y-2">
                    <span className="text-xs font-black bg-neobrutal-dark dark:bg-cream text-white dark:text-neobrutal-dark px-3 py-1 rounded-full uppercase tracking-wider border border-neobrutal-dark">
                        User Guide & Documentation
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black text-black dark:text-neobrutal-dark flex items-center gap-3">
                        <BookOpen className="w-10 h-10 stroke-[3px]" /> Guide to Vetora
                    </h1>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-300 max-w-2xl">
                        Welcome to Vetora! This comprehensive guide walks you through every feature and workflow in Vetora to help you manage your pet's health, routines, and reminders efficiently.
                    </p>
                </div>
                <div className="absolute right-4 bottom-0 opacity-10 pointer-events-none select-none">
                    <BookOpen className="w-64 h-64 text-black dark:text-white" />
                </div>
            </div>

            {/* Content sections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left side: Navigation / Table of Contents */}
                <div className="space-y-4 md:col-span-1">
                    <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant sticky top-6">
                        <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-pastel-orange" /> Core Modules
                        </h3>
                        <nav className="space-y-2">
                            <a href="#getting-started" className="flex items-center gap-2 font-black text-sm p-2 rounded-lg hover:bg-cream text-neobrutal-dark/80 hover:text-neobrutal-dark transition-all border border-transparent hover:border-neobrutal-dark">
                                🚀 Getting Started
                            </a>
                            <a href="#pet-management" className="flex items-center gap-2 font-black text-sm p-2 rounded-lg hover:bg-cream text-neobrutal-dark/80 hover:text-neobrutal-dark transition-all border border-transparent hover:border-neobrutal-dark">
                                🐾 Managing Your Pets
                            </a>
                            <a href="#schedules-reminders" className="flex items-center gap-2 font-black text-sm p-2 rounded-lg hover:bg-cream text-neobrutal-dark/80 hover:text-neobrutal-dark transition-all border border-transparent hover:border-neobrutal-dark">
                                ⏰ Schedules & Reminders
                            </a>
                            <a href="#care-tracking" className="flex items-center gap-2 font-black text-sm p-2 rounded-lg hover:bg-cream text-neobrutal-dark/80 hover:text-neobrutal-dark transition-all border border-transparent hover:border-neobrutal-dark">
                                🔥 Care Streak & Tracking
                            </a>
                            <a href="#vaccinations" className="flex items-center gap-2 font-black text-sm p-2 rounded-lg hover:bg-cream text-neobrutal-dark/80 hover:text-neobrutal-dark transition-all border border-transparent hover:border-neobrutal-dark">
                                💉 Vaccinations & Health
                            </a>
                        </nav>
                    </div>
                </div>

                {/* Right side: Detailed Sections */}
                <div className="md:col-span-2 space-y-8">
                    {/* Getting Started */}
                    <section id="getting-started" className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant space-y-4">
                        <h2 className="text-2xl font-black flex items-center gap-2 border-b-3 border-neobrutal-dark pb-2">
                            <span>🚀 Getting Started</span>
                        </h2>
                        <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                            Vetora is designed to simplify pet parenting. The main care dashboard acts as your central command center:
                        </p>
                        <ul className="space-y-2.5 text-sm font-bold text-slate-700 dark:text-slate-300">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-muted-green shrink-0 mt-0.5" />
                                <span><strong>Overview Stats:</strong> Instantly view your current pet care streak, daily completion rate, and lifetime completed tasks.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-muted-green shrink-0 mt-0.5" />
                                <span><strong>Task Actions:</strong> Add new pets or schedule reminders directly using the top-right header action buttons.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Pet Management */}
                    <section id="pet-management" className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant space-y-4">
                        <h2 className="text-2xl font-black flex items-center gap-2 border-b-3 border-neobrutal-dark pb-2">
                            <span>🐾 Managing Your Pets</span>
                        </h2>
                        <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                            To start scheduling tasks, you must first register your furry companions:
                        </p>
                        <div className="bg-cream border-2 border-neobrutal-dark p-4 rounded-2xl shadow-nb-lg space-y-2">
                            <h4 className="font-black text-sm flex items-center gap-1.5 text-amber-600 dark:text-pastel-orange">
                                <Heart className="w-4 h-4" /> Creating a Pet Profile
                            </h4>
                            <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                                Click the <strong className="text-neobrutal-dark">Add Pet</strong> button on the dashboard or navigate to the <strong className="text-neobrutal-dark">My Pets</strong> section. Provide their name, species (Dog, Cat, etc.), breed, age, gender, weight, and any custom medical notes. These notes are visible on pet cards for quick reference.
                            </p>
                        </div>
                    </section>

                    {/* Schedules & Reminders */}
                    <section id="schedules-reminders" className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant space-y-4">
                        <h2 className="text-2xl font-black flex items-center gap-2 border-b-3 border-neobrutal-dark pb-2">
                            <span>⏰ Schedules & Reminders</span>
                        </h2>
                        <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                            Routine is key to pet health. Vetora features a full calendar-driven reminder engine:
                        </p>
                        <ul className="space-y-3 text-sm font-bold text-slate-700 dark:text-slate-300">
                            <li className="flex items-start gap-2">
                                <Calendar className="w-5 h-5 text-blue-600 dark:text-pastel-blue shrink-0 mt-0.5" />
                                <div>
                                    <strong>Interactive Calendar:</strong> On the Schedules tab, click on any date square to open the reminder form automatically focused on that date.
                                </div>
                            </li>
                            <li className="flex items-start gap-2">
                                <Sparkles className="w-5 h-5 text-yellow-600 dark:text-pastel-yellow shrink-0 mt-0.5" />
                                <div>
                                    <strong>Recurring Tasks:</strong> Support for Daily, Weekly, Monthly, or Yearly task repetitions. Setup feeding, daily walks, weekly grooming, or yearly vaccinations once, and they will populate the schedule automatically.
                                </div>
                            </li>
                        </ul>
                    </section>

                    {/* Care Streak & Tracking */}
                    <section id="care-tracking" className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant space-y-4">
                        <h2 className="text-2xl font-black flex items-center gap-2 border-b-3 border-neobrutal-dark pb-2">
                            <span>🔥 Care Streak & Tracking</span>
                        </h2>
                        <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                            Stay motivated and hold yourself accountable using the streak system:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-cream border-2 border-neobrutal-dark p-4 rounded-xl shadow-nb-md">
                                <h4 className="font-black text-sm flex items-center gap-1.5">
                                    <Award className="w-4 h-4 text-pastel-orange" /> Streak Increment
                                </h4>
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">
                                    Completing tasks on time keeps your streak alive. The dashboard tracks historical activities so you can trace what care was performed.
                                </p>
                            </div>
                            <div className="bg-cream border-2 border-neobrutal-dark p-4 rounded-xl shadow-nb-md">
                                <h4 className="font-black text-sm flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-muted-green" /> Smart Cleanoff
                                </h4>
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">
                                    Once you check a task complete for today, it immediately leaves today's pending checklist and saves to the care log. Recurring tasks automatically return on their next scheduled day.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Vaccinations */}
                    <section id="vaccinations" className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant space-y-4">
                        <h2 className="text-2xl font-black flex items-center gap-2 border-b-3 border-neobrutal-dark pb-2">
                            <span>💉 Vaccinations & Health</span>
                        </h2>
                        <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                            Never miss an important vaccine booster again:
                        </p>
                        <ul className="space-y-2.5 text-sm font-bold text-slate-700 dark:text-slate-300">
                            <li className="flex items-start gap-2">
                                <Shield className="w-5 h-5 text-pink-600 dark:text-soft-pink shrink-0 mt-0.5" />
                                <span><strong>Logging Vaccinations:</strong> Log vaccine dates and titles under the Medical section for any pet profile.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Info className="w-5 h-5 text-blue-600 dark:text-pastel-blue shrink-0 mt-0.5" />
                                <span><strong>Dashboard Warnings:</strong> Important booster alerts due within the next 14 days automatically show warning cards at the bottom right of the dashboard.</span>
                            </li>
                        </ul>
                    </section>

                </div>
            </div>
        </div>
    );
}
