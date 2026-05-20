import { Head, Link, useForm, router } from '@inertiajs/react';
import { dashboard, pets as petsRoute, reminders as remindersRoute } from '@/routes';
import { 
    Plus, Heart, Calendar, Bell, ClipboardList, Check, Award, 
    Trash2, Sparkles, Shield, User, Info, CheckCircle2, AlertTriangle, Dog, Cat
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Pet {
    id: number;
    name: string;
    type: string;
    breed: string | null;
    age: number | null;
    gender: string;
    weight: number | null;
    medical_notes: string | null;
    vaccinations: any[];
}

interface Reminder {
    id: number;
    title: string;
    description: string | null;
    date: string;
    time: string | null;
    recurring_option: string;
    reminder_type: string;
    notification_method: string;
    pet: Pet;
}

interface Activity {
    id: number;
    pet: Pet;
    type: string;
    status: string;
    notes: string | null;
    created_at: string;
}

interface DashboardProps {
    pets: Pet[];
    todayReminders: Reminder[];
    upcomingMedical: Reminder[];
    recentActivities: Activity[];
    stats: {
        completionRate: number;
        streak: number;
        totalCompleted: number;
    };
}

export default function Dashboard({ 
    pets = [], 
    todayReminders = [], 
    upcomingMedical = [], 
    recentActivities = [], 
    stats 
}: DashboardProps) {
    const [isAddPetOpen, setIsAddPetOpen] = useState(false);
    const [isAddReminderOpen, setIsAddReminderOpen] = useState(false);

    // Form hooks for adding pet
    const { data: petData, setData: setPetData, post: postPet, reset: resetPet, errors: petErrors, processing: petProcessing } = useForm({
        name: '',
        type: 'Dog',
        breed: '',
        age: '',
        gender: 'female',
        weight: '',
        medical_notes: '',
    });

    // Form hooks for adding reminder
    const { data: reminderData, setData: setReminderData, post: postReminder, reset: resetReminder, errors: reminderErrors, processing: reminderProcessing } = useForm({
        pet_id: pets[0]?.id || '',
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        time: '08:00',
        recurring_option: 'none',
        reminder_type: 'feeding',
        notification_method: 'in_app',
    });

    const handleAddPet = (e: React.FormEvent) => {
        e.preventDefault();
        postPet('/pets', {
            onSuccess: () => {
                setIsAddPetOpen(false);
                resetPet();
                toast.success('Pet added successfully! 🐾');
            },
            onError: () => {
                toast.error('Failed to add pet. Please check fields.');
            }
        });
    };

    const handleAddReminder = (e: React.FormEvent) => {
        e.preventDefault();
        postReminder('/reminders', {
            onSuccess: () => {
                setIsAddReminderOpen(false);
                resetReminder();
                toast.success('Reminder scheduled! ⏰');
            },
            onError: () => {
                toast.error('Failed to schedule reminder.');
            }
        });
    };

    const handleCompleteReminder = (reminder: Reminder) => {
        router.post('/activities', {
            pet_id: reminder.pet.id,
            type: reminder.reminder_type,
            status: 'completed',
            notes: `Satisfied scheduled task: ${reminder.title}`,
            reminder_id: reminder.id,
        }, {
            onSuccess: () => {
                toast.success(`Marked "${reminder.title}" as completed! Good job! 🎉`);
            },
            preserveScroll: true
        });
    };

    const handleDeletePet = (id: number) => {
        if (confirm('Are you sure you want to delete this pet and all its reminders?')) {
            router.delete('/pets/' + id, {
                onSuccess: () => {
                    toast.success('Pet profile deleted.');
                }
            });
        }
    };

    const getPetEmoji = (type: string) => {
        const lower = type.toLowerCase();
        if (lower.includes('cat')) return '🐱';
        if (lower.includes('dog')) return '🐶';
        if (lower.includes('bird')) return '🦜';
        if (lower.includes('rabbit')) return '🐰';
        if (lower.includes('fish')) return '🐠';
        return '🐾';
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'feeding': return 'bg-pastel-yellow';
            case 'exercise': return 'bg-pastel-blue';
            case 'medication': return 'bg-soft-pink';
            case 'vet_visit': return 'bg-soft-purple';
            case 'grooming': return 'bg-pastel-orange';
            default: return 'bg-muted-green';
        }
    };

    return (
        <>
            <Head title="Dashboard - Vetora" />
            <div className="space-y-8 p-6 max-w-7xl mx-auto bg-cream min-h-screen text-neobrutal-dark pb-20">
                {/* Welcoming and quick buttons */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-4 border-neobrutal-dark pb-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight">Care Dashboard 🐾</h1>
                        <p className="font-bold text-slate-500 dark:text-slate-400 mt-1">Welcome back, Pet Parent! Keep up the amazing work.</p>
                    </div>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => setIsAddPetOpen(true)}
                            className="bg-pastel-yellow text-black border-3 border-neobrutal-dark px-5 py-3 rounded-2xl font-black shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all flex items-center gap-2 cursor-pointer"
                        >
                            <Plus className="w-5 h-5 stroke-[3px]" />
                            Add Pet
                        </button>
                        <button 
                            onClick={() => {
                                if (pets.length === 0) {
                                    toast.error('Add a pet first!');
                                    return;
                                }
                                setIsAddReminderOpen(true);
                            }}
                            className="bg-pastel-orange text-black border-3 border-neobrutal-dark px-5 py-3 rounded-2xl font-black shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all flex items-center gap-2 cursor-pointer"
                        >
                            <Calendar className="w-5 h-5 stroke-[2px]" />
                            Schedule Reminder
                        </button>
                    </div>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-soft-pink text-black border-4 border-neobrutal-dark p-6 rounded-2xl shadow-nb-xxl flex items-center justify-between">
                        <div>
                            <span className="font-extrabold text-black/75 text-sm uppercase tracking-wider block">Care Streak</span>
                            <span className="text-4xl font-black block mt-2">🔥 {stats.streak} Days</span>
                        </div>
                        <Award className="w-12 h-12 text-black opacity-80" />
                    </div>

                    <div className="bg-pastel-blue text-black border-4 border-neobrutal-dark p-6 rounded-2xl shadow-nb-xxl flex items-center justify-between">
                        <div>
                            <span className="font-extrabold text-black/75 text-sm uppercase tracking-wider block">Completion Rate</span>
                            <span className="text-4xl font-black block mt-2">📈 {stats.completionRate}%</span>
                        </div>
                        <CheckCircle2 className="w-12 h-12 text-black opacity-80" />
                    </div>

                    <div className="bg-pastel-yellow text-black border-4 border-neobrutal-dark p-6 rounded-2xl shadow-nb-xxl flex items-center justify-between">
                        <div>
                            <span className="font-extrabold text-black/75 text-sm uppercase tracking-wider block">Completed Tasks</span>
                            <span className="text-4xl font-black block mt-2">✨ {stats.totalCompleted} Total</span>
                        </div>
                        <Sparkles className="w-12 h-12 text-black opacity-80" />
                    </div>
                </div>

                {/* Grid layout for Dashboard content */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left: Today's reminders */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            <h2 className="text-2xl font-black flex items-center gap-2 mb-6">
                                <ClipboardList className="w-6 h-6" />
                                Today's Schedule ({todayReminders.length})
                            </h2>

                            {todayReminders.length === 0 ? (
                                <div className="text-center py-12 bg-cream border-3 border-dashed border-neobrutal-dark/40 rounded-2xl p-6">
                                    <span className="text-5xl block mb-3">🎉</span>
                                    <h3 className="font-black text-lg">No due tasks today!</h3>
                                    <p className="font-bold text-slate-500 dark:text-slate-400 text-sm mt-1">Your pets are all caught up! High five! ✋</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {todayReminders.map(reminder => (
                                        <div key={reminder.id} className="bg-cream border-3 border-neobrutal-dark p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-nb-lg">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 bg-card border-2 border-neobrutal-dark rounded-full flex items-center justify-center text-xl shadow-nb-sm">
                                                    {getPetEmoji(reminder.pet.type)}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h4 className="font-black text-base">{reminder.title}</h4>
                                                        <span className="text-xs font-black bg-card border border-neobrutal-dark px-2 py-0.5 rounded-full">
                                                            {reminder.pet.name}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                                                        {reminder.time ? `⏰ ${reminder.time}` : 'Anytime'} • {reminder.recurring_option !== 'none' ? `🔁 ${reminder.recurring_option}` : 'Once'}
                                                    </p>
                                                    {reminder.description && (
                                                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">{reminder.description}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 self-end sm:self-center">
                                                <span className={`text-xs font-black px-2.5 py-1 border-2 border-neobrutal-dark rounded-lg text-black ${getTypeColor(reminder.reminder_type)}`}>
                                                    {reminder.reminder_type}
                                                </span>
                                                <button
                                                    onClick={() => handleCompleteReminder(reminder)}
                                                    className="bg-muted-green border-2 border-neobrutal-dark p-1.5 rounded-lg shadow-nb-md hover:translate-y-[1px] hover:shadow-nb-sm cursor-pointer"
                                                    title="Mark Completed"
                                                >
                                                    <Check className="w-5 h-5 stroke-[3px] text-black" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Recent Activity Log */}
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            <h2 className="text-2xl font-black flex items-center gap-2 mb-6">
                                <Sparkles className="w-6 h-6" />
                                Care History (Last 10)
                            </h2>

                            {recentActivities.length === 0 ? (
                                <p className="font-bold text-slate-400 dark:text-slate-500 text-center py-6">No completed activities yet. Time to log some care!</p>
                            ) : (
                                <div className="space-y-3">
                                    {recentActivities.map(activity => (
                                        <div key={activity.id} className="flex items-center justify-between border-b border-dashed border-neobrutal-dark/20 pb-3 last:border-0 last:pb-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">{getPetEmoji(activity.pet.type)}</span>
                                                <div>
                                                    <span className="font-black text-sm">{activity.pet.name}</span>
                                                    <span className="font-bold text-slate-500 dark:text-slate-400 text-xs ml-2">completed {activity.type}</span>
                                                    {activity.notes && <p className="text-xs text-slate-400 dark:text-slate-500 italic mt-0.5">{activity.notes}</p>}
                                                </div>
                                            </div>
                                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                                                {new Date(activity.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Pets Quick List & Medical Warnings */}
                    <div className="space-y-6">
                        {/* Pets Quick list */}
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            <h2 className="text-2xl font-black flex items-center justify-between gap-2 mb-6">
                                <span className="flex items-center gap-2">🐾 My Pets</span>
                                <span className="text-xs font-black bg-pastel-blue text-black border-2 border-neobrutal-dark px-2.5 py-0.5 rounded-full">{pets.length} total</span>
                            </h2>

                            {pets.length === 0 ? (
                                <div className="text-center py-8">
                                    <p className="font-bold text-slate-500 dark:text-slate-400">No pets registered yet!</p>
                                    <button
                                        onClick={() => setIsAddPetOpen(true)}
                                        className="mt-3 text-sm font-black text-indigo-600 dark:text-indigo-400 underline cursor-pointer"
                                    >
                                        Register your first pet profile
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {pets.map(pet => (
                                        <div key={pet.id} className="bg-soft-yellow text-neobrutal-dark border-3 border-neobrutal-dark p-4 rounded-xl shadow-nb-lg relative group">
                                            <button 
                                                onClick={() => handleDeletePet(pet.id)}
                                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-soft-pink border border-neobrutal-dark p-1 rounded-md cursor-pointer hover:bg-red-400 transition-all"
                                                title="Delete Pet"
                                            >
                                                <Trash2 className="w-4 h-4 text-black" />
                                            </button>
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 bg-card border-2 border-neobrutal-dark rounded-xl flex items-center justify-center text-3xl shadow-nb-sm">
                                                    {getPetEmoji(pet.type)}
                                                </div>
                                                <div>
                                                    <h3 className="font-black text-lg text-neobrutal-dark">{pet.name}</h3>
                                                    <p className="text-xs font-bold text-neobrutal-dark/70 dark:text-slate-400">
                                                        {pet.breed || pet.type} • {pet.age ? `${pet.age} yrs` : 'Age unknown'} • {pet.weight ? `${pet.weight} kg` : 'Weight N/A'}
                                                    </p>
                                                </div>
                                            </div>
                                            {pet.medical_notes && (
                                                <div className="mt-2.5 pt-2.5 border-t border-dashed border-neobrutal-dark/20 text-xs font-semibold text-neobrutal-dark/80 flex gap-1">
                                                    <Info className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                                    <span className="line-clamp-2">{pet.medical_notes}</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Medical upcoming dates */}
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            <h2 className="text-xl font-black flex items-center gap-2 mb-6">
                                <Shield className="w-5 h-5 text-soft-purple fill-soft-purple" />
                                Medical Alerts (14 Days)
                            </h2>

                            {upcomingMedical.length === 0 ? (
                                <p className="font-bold text-slate-400 dark:text-slate-500 text-center py-6 text-sm">No medical visits or vaccines due soon.</p>
                            ) : (
                                <div className="space-y-3">
                                    {upcomingMedical.map(medical => (
                                        <div key={medical.id} className="bg-soft-purple/20 border-2 border-neobrutal-dark p-3 rounded-xl flex items-start gap-2.5 shadow-nb-md">
                                            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="font-black text-sm">{medical.title}</h4>
                                                <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-0.5">Pet: {medical.pet.name}</p>
                                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Due: {medical.date} {medical.time ? `@ ${medical.time}` : ''}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* MODALS */}
                
                {/* 1. Add Pet Modal */}
                {isAddPetOpen && (
                    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-modal w-full max-w-md animate-in fade-in zoom-in duration-200">
                            <div className="flex justify-between items-center border-b-3 border-neobrutal-dark pb-4 mb-4">
                                <h3 className="text-2xl font-black flex items-center gap-2">🐾 Add New Pet</h3>
                                <button onClick={() => setIsAddPetOpen(false)} className="font-black text-xl hover:scale-110 cursor-pointer">✕</button>
                            </div>
                            
                            <form onSubmit={handleAddPet} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-black mb-1">Pet Name *</label>
                                    <input 
                                        type="text" 
                                        required 
                                        value={petData.name} 
                                        onChange={e => setPetData('name', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        placeholder="e.g. Buddy"
                                    />
                                    {petErrors.name && <p className="text-xs text-red-500 font-bold mt-1">{petErrors.name}</p>}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Pet Type *</label>
                                        <select 
                                            value={petData.type} 
                                            onChange={e => setPetData('type', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        >
                                            <option value="Dog">Dog 🐕</option>
                                            <option value="Cat">Cat 🐈</option>
                                            <option value="Bird">Bird 🦜</option>
                                            <option value="Rabbit">Rabbit 🐰</option>
                                            <option value="Other">Other 🐾</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black mb-1">Gender *</label>
                                        <select 
                                            value={petData.gender} 
                                            onChange={e => setPetData('gender', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        >
                                            <option value="female">Female ♀</option>
                                            <option value="male">Male ♂</option>
                                            <option value="unknown">Unknown ❓</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Breed</label>
                                        <input 
                                            type="text" 
                                            value={petData.breed} 
                                            onChange={e => setPetData('breed', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                            placeholder="e.g. Shiba Inu"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black mb-1">Age (Years)</label>
                                        <input 
                                            type="number" 
                                            min="0"
                                            value={petData.age} 
                                            onChange={e => setPetData('age', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                            placeholder="e.g. 3"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Weight (kg)</label>
                                        <input 
                                            type="number" 
                                            step="0.01" 
                                            min="0"
                                            value={petData.weight} 
                                            onChange={e => setPetData('weight', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                            placeholder="e.g. 12.5"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-black mb-1">Medical Notes / Details</label>
                                    <textarea 
                                        value={petData.medical_notes} 
                                        onChange={e => setPetData('medical_notes', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none h-20"
                                        placeholder="Grain allergy, afraid of thunder, medication, etc."
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={petProcessing}
                                    className="w-full bg-pastel-yellow text-black border-3 border-neobrutal-dark py-3 rounded-2xl font-black text-lg shadow-nb-xl hover:translate-y-[2px] hover:shadow-nb-md transition-all cursor-pointer block text-center"
                                >
                                    {petProcessing ? 'Saving Profile...' : 'Save Pet Profile 🐾'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* 2. Add Reminder Modal */}
                {isAddReminderOpen && (
                    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-modal w-full max-w-md animate-in fade-in zoom-in duration-200">
                            <div className="flex justify-between items-center border-b-3 border-neobrutal-dark pb-4 mb-4">
                                <h3 className="text-2xl font-black flex items-center gap-2">⏰ Schedule Task</h3>
                                <button onClick={() => setIsAddReminderOpen(false)} className="font-black text-xl hover:scale-110 cursor-pointer">✕</button>
                            </div>
                            
                            <form onSubmit={handleAddReminder} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-black mb-1">Select Pet *</label>
                                    <select 
                                        required
                                        value={reminderData.pet_id} 
                                        onChange={e => setReminderData('pet_id', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                    >
                                        {pets.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-black mb-1">Task Title *</label>
                                    <input 
                                        type="text" 
                                        required 
                                        value={reminderData.title} 
                                        onChange={e => setReminderData('title', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        placeholder="e.g. Afternoon Kibble, Flea Meds"
                                    />
                                    {reminderErrors.title && <p className="text-xs text-red-500 font-bold mt-1">{reminderErrors.title}</p>}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Date *</label>
                                        <input 
                                            type="date" 
                                            required 
                                            value={reminderData.date} 
                                            onChange={e => setReminderData('date', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black mb-1">Time</label>
                                        <input 
                                            type="time" 
                                            value={reminderData.time} 
                                            onChange={e => setReminderData('time', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Recurrence *</label>
                                        <select 
                                            value={reminderData.recurring_option} 
                                            onChange={e => setReminderData('recurring_option', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        >
                                            <option value="none">Once Only</option>
                                            <option value="daily">Everyday</option>
                                            <option value="weekly">Weekly</option>
                                            <option value="monthly">Monthly</option>
                                            <option value="yearly">Yearly</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black mb-1">Task Type *</label>
                                        <select 
                                            value={reminderData.reminder_type} 
                                            onChange={e => setReminderData('reminder_type', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        >
                                            <option value="feeding">Feeding 🥣</option>
                                            <option value="exercise">Exercise 🏃‍♂️</option>
                                            <option value="medication">Medication 💊</option>
                                            <option value="vet_visit">Vet Visit 🏥</option>
                                            <option value="grooming">Grooming ✂️</option>
                                            <option value="vaccination">Vaccination 💉</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Alert Via *</label>
                                        <select 
                                            value={reminderData.notification_method} 
                                            onChange={e => setReminderData('notification_method', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        >
                                            <option value="in_app">In-App Notification Only</option>
                                            <option value="email">Email Notification Only</option>
                                            <option value="both">Both (In-App + Email)</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-black mb-1">Notes / Instructions</label>
                                    <input 
                                        type="text" 
                                        value={reminderData.description} 
                                        onChange={e => setReminderData('description', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        placeholder="e.g. Serve cold, walk 2 miles"
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={reminderProcessing}
                                    className="w-full bg-pastel-orange text-black border-3 border-neobrutal-dark py-3 rounded-2xl font-black text-lg shadow-nb-xl hover:translate-y-[2px] hover:shadow-nb-md transition-all cursor-pointer block text-center"
                                >
                                    {reminderProcessing ? 'Scheduling...' : 'Set Reminder ⏰'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
