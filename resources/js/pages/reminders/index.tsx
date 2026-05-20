import { Head, useForm, router } from '@inertiajs/react';
import { Plus, Trash2, Calendar, Bell, Clock, ClipboardList, Check, Info, Filter, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Pet {
    id: number;
    name: string;
    type: string;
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

interface RemindersIndexProps {
    reminders: Reminder[];
    pets: Pet[];
}

export default function RemindersIndex({ reminders = [], pets = [] }: RemindersIndexProps) {
    const [isAddReminderOpen, setIsAddReminderOpen] = useState(false);
    const [selectedPetFilter, setSelectedPetFilter] = useState<string>('all');
    const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');
    
    // Calendar State
    const [currentDate, setCurrentDate] = useState(new Date());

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

    const handleAddReminder = (e: React.FormEvent) => {
        e.preventDefault();
        postReminder('/reminders', {
            onSuccess: () => {
                setIsAddReminderOpen(false);
                resetReminder();
                toast.success('New task scheduled! ⏰');
            },
            onError: () => {
                toast.error('Failed to save reminder.');
            }
        });
    };

    const handleDeleteReminder = (id: number) => {
        if (confirm('Are you sure you want to cancel and delete this reminder?')) {
            router.delete('/reminders/' + id, {
                onSuccess: () => {
                    toast.success('Reminder deleted successfully.');
                }
            });
        }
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
                toast.success(`Completed: ${reminder.title}! 🎉`);
            },
            preserveScroll: true
        });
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
            case 'feeding': return 'bg-pastel-yellow text-amber-800 border-amber-300';
            case 'exercise': return 'bg-pastel-blue text-blue-800 border-blue-300';
            case 'medication': return 'bg-soft-pink text-pink-800 border-pink-300';
            case 'vet_visit': return 'bg-soft-purple text-purple-800 border-purple-300';
            case 'grooming': return 'bg-pastel-orange text-orange-800 border-orange-300';
            default: return 'bg-muted-green text-green-800 border-green-300';
        }
    };

    // Filter Reminders
    const filteredReminders = reminders.filter(r => {
        const matchesPet = selectedPetFilter === 'all' || r.pet.id.toString() === selectedPetFilter;
        const matchesType = selectedTypeFilter === 'all' || r.reminder_type === selectedTypeFilter;
        return matchesPet && matchesType;
    });

    // Calendar Calculations
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        return new Date(year, month, 1).getDay(); // 0 is Sunday, 1 is Monday, etc.
    };

    const daysInMonth = getDaysInMonth(currentDate);
    const firstDayIndex = getFirstDayOfMonth(currentDate);

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const calendarCells = [];
    // Add empty cells for padding before the 1st of the month
    for (let i = 0; i < firstDayIndex; i++) {
        calendarCells.push(null);
    }
    // Add cells for each day
    for (let d = 1; d <= daysInMonth; d++) {
        calendarCells.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), d));
    }

    const checkReminderOnDate = (date: Date, reminder: Reminder) => {
        const remDate = new Date(reminder.date);
        const isSameDay = remDate.getFullYear() === date.getFullYear() &&
                         remDate.getMonth() === date.getMonth() &&
                         remDate.getDate() === date.getDate();

        if (isSameDay) return true;
        if (reminder.recurring_option === 'none') return false;

        // Check recurrence options
        if (remDate <= date) {
            if (reminder.recurring_option === 'daily') return true;
            if (reminder.recurring_option === 'weekly' && remDate.getDay() === date.getDay()) return true;
            if (reminder.recurring_option === 'monthly' && remDate.getDate() === date.getDate()) return true;
            if (reminder.recurring_option === 'yearly' && remDate.getMonth() === date.getMonth() && remDate.getDate() === date.getDate()) return true;
        }
        return false;
    };

    const getRemindersForDate = (date: Date) => {
        return reminders.filter(r => checkReminderOnDate(date, r));
    };

    return (
        <>
            <Head title="Schedules & Reminders - Vetora" />
            <div className="space-y-8 p-6 max-w-7xl mx-auto bg-cream min-h-screen text-neobrutal-dark pb-20">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-neobrutal-dark pb-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight">Care Schedules ⏰</h1>
                        <p className="font-bold text-slate-500 dark:text-slate-400 mt-1">Schedule daily tasks, visualize schedules, and track completions.</p>
                    </div>
                    <button 
                        onClick={() => {
                            if (pets.length === 0) {
                                toast.error('Add a pet first!');
                                    return;
                                }
                                setIsAddReminderOpen(true);
                            }}
                        className="bg-pastel-orange text-black border-3 border-neobrutal-dark px-5 py-3 rounded-2xl font-black shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                        <Plus className="w-5 h-5 stroke-[3px]" />
                        Schedule Reminder
                    </button>
                </div>

                {/* Main section: Left: Interactive Calendar, Right: Reminders List */}
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* Left: Calendar view */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            
                            {/* Calendar Navigation */}
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-black flex items-center gap-2">
                                    <Calendar className="w-6 h-6" />
                                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                                </h2>
                                <div className="flex gap-2">
                                    <button 
                                        onClick={prevMonth}
                                        className="bg-cream border-2 border-neobrutal-dark p-2 rounded-xl shadow-nb-md hover:translate-y-[1px] hover:shadow-nb-sm cursor-pointer"
                                    >
                                        <ArrowLeft className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={nextMonth}
                                        className="bg-cream border-2 border-neobrutal-dark p-2 rounded-xl shadow-nb-md hover:translate-y-[1px] hover:shadow-nb-sm cursor-pointer"
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Calendar Grid */}
                            <div className="grid grid-cols-7 gap-2 text-center font-black text-xs uppercase text-slate-500 border-b-2 border-neobrutal-dark/20 pb-2 mb-2">
                                <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                            </div>

                            <div className="grid grid-cols-7 gap-2">
                                {calendarCells.map((cell, idx) => {
                                    if (cell === null) {
                                        return <div key={`empty-${idx}`} className="aspect-square bg-slate-50/50 border border-dashed border-slate-200 rounded-lg"></div>;
                                    }

                                    const dayReminders = getRemindersForDate(cell);
                                    const isToday = new Date().toDateString() === cell.toDateString();

                                    return (
                                        <div 
                                            key={`day-${cell.getDate()}`}
                                            onClick={() => {
                                                if (pets.length === 0) {
                                                    toast.error('Add a pet first!');
                                                    return;
                                                }
                                                setReminderData('date', cell.toISOString().split('T')[0]);
                                                setIsAddReminderOpen(true);
                                            }}
                                            className={`aspect-square p-1.5 border-2 rounded-xl flex flex-col justify-between hover:border-neobrutal-dark cursor-pointer transition-all ${
                                                isToday 
                                                    ? 'bg-soft-pink/30 border-soft-pink border-3' 
                                                    : 'bg-cream/40 border-slate-200'
                                            }`}
                                        >
                                            <span className={`text-xs font-black self-start ${isToday ? 'bg-soft-pink border border-neobrutal-dark px-1.5 py-0.5 rounded-full' : ''}`}>
                                                {cell.getDate()}
                                            </span>
                                            
                                            {/* Micro Dots for scheduled reminders */}
                                            {dayReminders.length > 0 && (
                                                <div className="flex flex-wrap gap-0.5 max-h-6 overflow-hidden">
                                                    {dayReminders.slice(0, 4).map(rem => (
                                                        <span 
                                                            key={rem.id} 
                                                            className={`w-2 h-2 rounded-full border border-neobrutal-dark/50 ${
                                                                rem.reminder_type === 'feeding' ? 'bg-pastel-yellow' :
                                                                rem.reminder_type === 'exercise' ? 'bg-pastel-blue' :
                                                                rem.reminder_type === 'medication' ? 'bg-soft-pink' :
                                                                'bg-soft-purple'
                                                            }`}
                                                            title={rem.title}
                                                        ></span>
                                                    ))}
                                                    {dayReminders.length > 4 && (
                                                        <span className="text-[8px] font-black text-slate-500">+{dayReminders.length - 4}</span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                        </div>
                    </div>

                    {/* Right: Reminders list & Filters */}
                    <div className="space-y-6">
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
                                <Filter className="w-5 h-5" /> Filters
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Filter by Pet</label>
                                    <select
                                        value={selectedPetFilter}
                                        onChange={e => setSelectedPetFilter(e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2 rounded-xl font-bold bg-cream focus:outline-none"
                                    >
                                        <option value="all">All Pets 🐾</option>
                                        {pets.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Filter by Type</label>
                                    <select
                                        value={selectedTypeFilter}
                                        onChange={e => setSelectedTypeFilter(e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2 rounded-xl font-bold bg-cream focus:outline-none"
                                    >
                                        <option value="all">All Types 🔁</option>
                                        <option value="feeding">Feeding 🥣</option>
                                        <option value="exercise">Exercise 🏃‍♂️</option>
                                        <option value="medication">Medication 💊</option>
                                        <option value="vet_visit">Vet Visit 🏥</option>
                                        <option value="grooming">Grooming ✂️</option>
                                        <option value="vaccination">Vaccination 💉</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Reminders List */}
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-giant">
                            <h2 className="text-xl font-black mb-6 flex items-center justify-between">
                                <span>Task List</span>
                                <span className="text-xs font-black bg-pastel-yellow text-black border-2 border-neobrutal-dark px-2 py-0.5 rounded-md">
                                    {filteredReminders.length} Scheduled
                                </span>
                            </h2>

                            {filteredReminders.length === 0 ? (
                                <p className="text-sm font-bold text-slate-400 text-center py-8 italic">No matching tasks found.</p>
                            ) : (
                                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                                    {filteredReminders.map(rem => (
                                        <div key={rem.id} className="bg-cream border-2 border-neobrutal-dark p-3.5 rounded-xl shadow-nb-lg relative group">
                                            <div className="flex justify-between items-start gap-2">
                                                <div>
                                                    <div className="flex items-center gap-1.5 flex-wrap">
                                                        <h4 className="font-black text-sm">{rem.title}</h4>
                                                        <span className="text-[10px] font-black bg-card text-neobrutal-dark border border-neobrutal-dark px-1.5 rounded-full">
                                                            {rem.pet.name}
                                                        </span>
                                                    </div>
                                                    <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                                                        <Calendar className="w-3.5 h-3.5" /> {rem.date} {rem.time ? `@ ${rem.time}` : ''}
                                                    </p>
                                                    {rem.recurring_option !== 'none' && (
                                                        <span className="text-[9px] font-black bg-card text-neobrutal-dark border border-neobrutal-dark px-1.5 py-0.5 rounded-md mt-1 inline-block">
                                                            🔁 {rem.recurring_option}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="flex items-center gap-1.5 shrink-0">
                                                    <button
                                                        onClick={() => handleCompleteReminder(rem)}
                                                        className="bg-muted-green text-black border border-neobrutal-dark p-1 rounded-md cursor-pointer hover:scale-105"
                                                        title="Mark complete"
                                                    >
                                                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteReminder(rem.id)}
                                                        className="bg-soft-pink text-black border border-neobrutal-dark p-1 rounded-md cursor-pointer hover:scale-105"
                                                        title="Delete reminder"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5 text-black" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>

                {/* MODAL */}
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
                                        placeholder="e.g. Afternoon Kibble, Grooming Walk"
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
