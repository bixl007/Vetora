import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import { Sparkles, Heart, Bell, Calendar, Shield, ClipboardList, CheckCircle } from 'lucide-react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Vetora - Smart Pet Care Companion" />
            <div className="min-h-screen bg-cream text-neobrutal-dark font-sans selection:bg-pastel-yellow selection:text-black">
                {/* Header */}
                <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b-4 border-neobrutal-dark px-6 py-4">
                    <div className="max-w-6xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="bg-pastel-orange text-black border-3 border-neobrutal-dark p-2 rounded-xl shadow-nb-lg">
                                <Heart className="w-6 h-6 fill-white text-black" />
                            </div>
                            <span className="font-extrabold text-2xl tracking-tight">Vetora</span>
                        </div>
                        
                        <nav className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="bg-pastel-blue text-black border-3 border-neobrutal-dark px-5 py-2 rounded-xl font-bold shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="font-bold text-lg hover:underline underline-offset-4 px-2 py-1"
                                    >
                                        Log in
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href={register()}
                                            className="bg-pastel-yellow text-black border-3 border-neobrutal-dark px-5 py-2 rounded-xl font-bold shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all"
                                        >
                                            Get Started Free
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="max-w-6xl mx-auto px-6 py-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 bg-soft-pink text-black border-2 border-neobrutal-dark px-4 py-1.5 rounded-full font-bold text-sm shadow-nb-md">
                                <Sparkles className="w-4 h-4 text-black fill-current" />
                                <span>The Ultimate Pet Care Companion</span>
                            </div>
                            
                            <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight">
                                Keep Your <span className="bg-pastel-orange text-black px-2 py-1 border-3 border-neobrutal-dark rounded-xl shadow-nb-xl">Pets</span> Happy, Healthy & Scheduled!
                            </h1>
                            
                            <p className="text-xl font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                                Vetora helps you manage vaccines, schedule feeding times, track daily activities, and get real-time email reminders. All inside a beautiful, simple dashboard.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                <Link
                                    href={register()}
                                    className="bg-pastel-yellow text-black border-3 border-neobrutal-dark px-8 py-4 rounded-2xl font-black text-xl text-center shadow-nb-giant hover:translate-y-[3px] hover:shadow-nb-lg transition-all"
                                >
                                    Start Tracking Now
                                </Link>
                                <Link
                                    href={login()}
                                    className="bg-card text-neobrutal-dark border-3 border-neobrutal-dark px-8 py-4 rounded-2xl font-bold text-xl text-center shadow-nb-giant hover:translate-y-[3px] hover:shadow-nb-lg transition-all"
                                >
                                    Log In
                                </Link>
                            </div>

                            <div className="flex items-center gap-6 pt-4 text-sm font-semibold flex-wrap">
                                <span className="flex items-center gap-1.5"><CheckCircle className="w-5 h-5 text-muted-green dark:text-emerald-400" /> Complete Pet Profiles</span>
                                <span className="flex items-center gap-1.5"><CheckCircle className="w-5 h-5 text-pastel-blue dark:text-sky-400" /> Smart Reminders</span>
                                <span className="flex items-center gap-1.5"><CheckCircle className="w-5 h-5 text-soft-pink dark:text-pink-400" /> 100% Free</span>
                            </div>
                        </div>

                        {/* Interactive UI Mockup */}
                        <div className="relative">
                            <div className="bg-soft-yellow text-black border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-modal space-y-6">
                                <div className="flex items-center justify-between border-b-3 border-black pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-pastel-blue text-black rounded-full border-3 border-black flex items-center justify-center font-black text-xl">
                                            🐕
                                        </div>
                                        <div>
                                            <h3 className="font-extrabold text-lg">Luna's Care Log</h3>
                                            <span className="text-xs bg-muted-green text-black px-2 py-0.5 border-2 border-black rounded-full font-bold">Healthy • Active</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xs font-bold text-black/60">Streak</span>
                                        <div className="font-black text-xl text-orange-600">🔥 5 Days</div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="bg-card text-neobrutal-dark border-3 border-neobrutal-dark p-3 rounded-xl flex items-center justify-between shadow-nb-lg">
                                        <div className="flex items-center gap-2.5">
                                            <ClipboardList className="w-5 h-5 text-pastel-orange" />
                                            <div>
                                                <h4 className="font-bold text-sm">Morning Meal</h4>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">1.5 cups dry food</p>
                                            </div>
                                        </div>
                                        <span className="text-xs bg-muted-green text-black border-2 border-black px-2 py-0.5 rounded-md font-bold">Completed</span>
                                    </div>

                                    <div className="bg-card text-neobrutal-dark border-3 border-neobrutal-dark p-3 rounded-xl flex items-center justify-between shadow-nb-lg">
                                        <div className="flex items-center gap-2.5">
                                            <Heart className="w-5 h-5 text-soft-pink fill-soft-pink" />
                                            <div>
                                                <h4 className="font-bold text-sm">Evening Walk</h4>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Scheduled for 5:00 PM</p>
                                            </div>
                                        </div>
                                        <span className="text-xs bg-pastel-yellow text-black border-2 border-black px-2 py-0.5 rounded-md font-bold">Due</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Decorative badge */}
                            <div className="absolute -bottom-6 -right-6 bg-soft-pink text-black border-3 border-black p-4 rounded-2xl shadow-nb-xl rotate-6 font-extrabold max-w-[150px] text-center hidden sm:block">
                                Loved by 10k+ Pets! 🐾
                            </div>
                        </div>
                    </div>
                </main>

                {/* Features Section */}
                <section className="bg-pastel-blue/15 border-y-4 border-neobrutal-dark py-20 px-6">
                    <div className="max-w-6xl mx-auto space-y-12">
                        <div className="text-center space-y-4 max-w-2xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-black">All-in-One Pet Care System</h2>
                            <p className="font-medium text-slate-600 dark:text-slate-300">Vetora provides everything you need to keep track of your pets' busy schedules and essential health milestones.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Card 1 */}
                            <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-2xl shadow-nb-giant">
                                <div className="bg-pastel-orange text-black w-12 h-12 rounded-xl border-3 border-neobrutal-dark flex items-center justify-center mb-4 shadow-nb-md">
                                    <Bell className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Smart Reminders</h3>
                                <p className="font-medium text-slate-600 dark:text-slate-300">Get instant in-app alerts and scheduled email notifications so you never miss a vaccination or medication dose.</p>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-2xl shadow-nb-giant">
                                <div className="bg-soft-purple text-black w-12 h-12 rounded-xl border-3 border-neobrutal-dark flex items-center justify-center mb-4 shadow-nb-md">
                                    <Calendar className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Interactive Calendar</h3>
                                <p className="font-medium text-slate-600 dark:text-slate-300">Visualize your pets' schedules in a beautiful interactive calendar grid. Toggle filters and schedule new tasks instantly.</p>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-2xl shadow-nb-giant">
                                <div className="bg-muted-green text-black w-12 h-12 rounded-xl border-3 border-neobrutal-dark flex items-center justify-center mb-4 shadow-nb-md">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Health Log</h3>
                                <p className="font-medium text-slate-600 dark:text-slate-300">Store complete vaccination histories, vet logs, weight metrics, age information, and custom medical notes.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-cream border-t-4 border-neobrutal-dark py-12 px-6">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <Heart className="w-6 h-6 text-pastel-orange fill-pastel-orange" />
                            <span className="font-black text-xl">Vetora</span>
                        </div>
                        <p className="font-bold text-slate-500 dark:text-slate-400 text-sm">
                            © 2026 Vetora Inc. Keeping pets healthy, one reminder at a time.
                        </p>
                        <div className="flex gap-4">
                            <Link href={login()} className="font-bold text-sm hover:underline">Log In</Link>
                            <Link href={register()} className="font-bold text-sm hover:underline">Sign Up</Link>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
