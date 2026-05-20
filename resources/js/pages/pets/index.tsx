import { Head, useForm, router } from '@inertiajs/react';
import { Plus, Trash2, Shield, Calendar, Info, Heart, Check, Weight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Vaccination {
    id: number;
    name: string;
    date_given: string;
    next_due_date: string | null;
    notes: string | null;
}

interface Pet {
    id: number;
    name: string;
    type: string;
    breed: string | null;
    age: number | null;
    gender: string;
    weight: number | null;
    medical_notes: string | null;
    vaccinations: Vaccination[];
}

interface PetsIndexProps {
    pets: Pet[];
}

export default function PetsIndex({ pets = [] }: PetsIndexProps) {
    const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
    const [isAddPetOpen, setIsAddPetOpen] = useState(false);
    const [isVaccinationOpen, setIsVaccinationOpen] = useState(false);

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

    // Form hooks for vaccination record
    const { data: vacData, setData: setVacData, post: postVac, reset: resetVac, errors: vacErrors, processing: vacProcessing } = useForm({
        pet_id: '',
        name: '',
        date_given: new Date().toISOString().split('T')[0],
        next_due_date: '',
        notes: '',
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

    const handleAddVaccination = (e: React.FormEvent) => {
        e.preventDefault();
        postVac('/vaccinations', {
            onSuccess: () => {
                setIsVaccinationOpen(false);
                resetVac();
                toast.success('Vaccination record logged! 💉');
            },
            onError: () => {
                toast.error('Failed to log vaccination.');
            }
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

    const handleDeleteVaccination = (id: number) => {
        if (confirm('Delete this vaccination record?')) {
            router.delete('/vaccinations/' + id, {
                onSuccess: () => {
                    toast.success('Vaccination record deleted.');
                }
            });
        }
    };

    const getPetEmoji = (type: string) => {
        const lower = type.toLowerCase();
        if (lower.includes('cat')) return '🐈';
        if (lower.includes('dog')) return '🐕';
        if (lower.includes('bird')) return '🦜';
        if (lower.includes('rabbit')) return '🐰';
        if (lower.includes('fish')) return '🐠';
        return '🐾';
    };

    return (
        <>
            <Head title="My Pets - Vetora" />
            <div className="space-y-8 p-6 max-w-7xl mx-auto bg-cream min-h-screen text-neobrutal-dark pb-20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-neobrutal-dark pb-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight">My Pets 🐾</h1>
                        <p className="font-bold text-slate-500 dark:text-slate-400 mt-1">Manage pet profiles, add medical notes, and log vaccinations.</p>
                    </div>
                    <button 
                        onClick={() => setIsAddPetOpen(true)}
                        className="bg-pastel-yellow text-black border-3 border-neobrutal-dark px-5 py-3 rounded-2xl font-black shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                        <Plus className="w-5 h-5 stroke-[3px]" />
                        Register New Pet
                    </button>
                </div>

                {pets.length === 0 ? (
                    <div className="text-center py-20 bg-card border-4 border-neobrutal-dark rounded-3xl p-10 max-w-xl mx-auto shadow-nb-giant">
                        <span className="text-6xl block mb-4">🐶🐱🐹</span>
                        <h2 className="text-3xl font-black">No pets registered!</h2>
                        <p className="font-bold text-slate-500 dark:text-slate-400 mt-2">Add a profile for your dog, cat, or other pet companion to get started.</p>
                        <button
                            onClick={() => setIsAddPetOpen(true)}
                            className="mt-6 bg-pastel-yellow text-black border-3 border-neobrutal-dark px-6 py-3 rounded-xl font-black shadow-nb-lg hover:translate-y-[2px] hover:shadow-nb-sm transition-all cursor-pointer"
                        >
                            Add Your First Pet
                        </button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                        {pets.map(pet => (
                            <div key={pet.id} className="bg-card border-4 border-neobrutal-dark rounded-3xl shadow-nb-giant overflow-hidden flex flex-col justify-between">
                                <div className="p-6 space-y-6">
                                    {/* Pet Header */}
                                    <div className="flex items-start justify-between border-b-2 border-dashed border-neobrutal-dark pb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-soft-yellow text-black border-3 border-neobrutal-dark rounded-2xl flex items-center justify-center text-4xl shadow-nb-md">
                                                {getPetEmoji(pet.type)}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h2 className="text-2xl font-black">{pet.name}</h2>
                                                    <span className="text-xs font-black bg-pastel-blue text-black border border-neobrutal-dark px-2.5 py-0.5 rounded-full uppercase">
                                                        {pet.gender}
                                                    </span>
                                                </div>
                                                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                                                    {pet.breed || pet.type} • {pet.age ? `${pet.age} Years Old` : 'Age N/A'}
                                                </p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => handleDeletePet(pet.id)}
                                            className="bg-soft-pink text-black border-2 border-neobrutal-dark p-2 rounded-xl shadow-nb-md hover:translate-y-[1px] hover:shadow-nb-sm hover:bg-red-400 transition-all cursor-pointer"
                                            title="Delete Pet"
                                        >
                                            <Trash2 className="w-5 h-5 text-black" />
                                        </button>
                                    </div>

                                    {/* Medical & Weight specs */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-cream border-2 border-neobrutal-dark p-3 rounded-xl shadow-nb-md flex items-center gap-2">
                                            <Weight className="w-5 h-5 text-pastel-orange" />
                                            <div>
                                                <span className="text-[10px] uppercase font-black text-slate-500 dark:text-slate-400 block">Weight</span>
                                                <span className="text-sm font-bold">{pet.weight ? `${pet.weight} kg` : 'Weight N/A'}</span>
                                            </div>
                                        </div>
                                        <div className="bg-cream border-2 border-neobrutal-dark p-3 rounded-xl shadow-nb-md flex items-center gap-2">
                                            <Heart className="w-5 h-5 text-soft-pink" />
                                            <div>
                                                <span className="text-[10px] uppercase font-black text-slate-500 dark:text-slate-400 block">Type</span>
                                                <span className="text-sm font-bold">{pet.type}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Medical notes */}
                                    {pet.medical_notes && (
                                        <div className="bg-soft-yellow/20 border-2 border-neobrutal-dark p-4 rounded-xl shadow-nb-md">
                                            <h4 className="font-black text-sm flex items-center gap-1.5 mb-1">
                                                <Info className="w-4 h-4 text-amber-500 fill-amber-100" />
                                                Medical Notes
                                            </h4>
                                            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{pet.medical_notes}</p>
                                        </div>
                                    )}

                                    {/* Vaccinations List */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-black text-sm flex items-center gap-1.5">
                                                <Shield className="w-4 h-4 text-pastel-blue" />
                                                Vaccinations ({pet.vaccinations.length})
                                            </h4>
                                            <button
                                                onClick={() => {
                                                    setVacData('pet_id', pet.id.toString());
                                                    setSelectedPet(pet);
                                                    setIsVaccinationOpen(true);
                                                }}
                                                className="text-xs font-black bg-pastel-blue text-black border-2 border-neobrutal-dark px-2.5 py-1 rounded-lg shadow-nb-md hover:translate-y-[1px] hover:shadow-nb-sm cursor-pointer"
                                            >
                                                Log Vaccine
                                            </button>
                                        </div>

                                        {pet.vaccinations.length === 0 ? (
                                            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 italic">No logged vaccinations for this pet.</p>
                                        ) : (
                                            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                                                {pet.vaccinations.map(v => (
                                                    <div key={v.id} className="bg-cream border border-neobrutal-dark/50 p-2.5 rounded-lg flex items-center justify-between text-xs">
                                                        <div>
                                                            <span className="font-extrabold text-slate-800 dark:text-slate-200">{v.name}</span>
                                                            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                                                                Given: {v.date_given} {v.next_due_date ? `• Next due: ${v.next_due_date}` : ''}
                                                            </div>
                                                        </div>
                                                        <button 
                                                            onClick={() => handleDeleteVaccination(v.id)}
                                                            className="text-slate-400 hover:text-red-500 cursor-pointer"
                                                            title="Delete vaccine log"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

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
                                        placeholder="e.g. Luna"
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
                                            placeholder="e.g. Golden Retriever"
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
                                            placeholder="e.g. 28.5"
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

                {/* 2. Log Vaccination Modal */}
                {isVaccinationOpen && selectedPet && (
                    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                        <div className="bg-card border-4 border-neobrutal-dark p-6 rounded-3xl shadow-nb-modal w-full max-w-md animate-in fade-in zoom-in duration-200">
                            <div className="flex justify-between items-center border-b-3 border-neobrutal-dark pb-4 mb-4">
                                <h3 className="text-2xl font-black flex items-center gap-2">💉 Log Vaccine: {selectedPet.name}</h3>
                                <button onClick={() => setIsVaccinationOpen(false)} className="font-black text-xl hover:scale-110 cursor-pointer">✕</button>
                            </div>
                            
                            <form onSubmit={handleAddVaccination} className="space-y-4">
                                <input type="hidden" value={vacData.pet_id} />
                                
                                <div>
                                    <label className="block text-sm font-black mb-1">Vaccine Name *</label>
                                    <input 
                                        type="text" 
                                        required 
                                        value={vacData.name} 
                                        onChange={e => setVacData('name', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        placeholder="e.g. Rabies Booster, DHPP"
                                    />
                                    {vacErrors.name && <p className="text-xs text-red-500 font-bold mt-1">{vacErrors.name}</p>}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-black mb-1">Date Given *</label>
                                        <input 
                                            type="date" 
                                            required 
                                            value={vacData.date_given} 
                                            onChange={e => setVacData('date_given', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black mb-1">Next Due Date</label>
                                        <input 
                                            type="date" 
                                            value={vacData.next_due_date} 
                                            onChange={e => setVacData('next_due_date', e.target.value)}
                                            className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-black mb-1">Notes / Admin Details</label>
                                    <input 
                                        type="text" 
                                        value={vacData.notes} 
                                        onChange={e => setVacData('notes', e.target.value)}
                                        className="w-full border-3 border-neobrutal-dark p-2.5 rounded-xl font-bold bg-cream focus:outline-none"
                                        placeholder="Given by Dr. Smith, side effects, batch no."
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={vacProcessing}
                                    className="w-full bg-pastel-blue text-black border-3 border-neobrutal-dark py-3 rounded-2xl font-black text-lg shadow-nb-xl hover:translate-y-[2px] hover:shadow-nb-md transition-all cursor-pointer block text-center"
                                >
                                    {vacProcessing ? 'Logging Record...' : 'Log Vaccination Record 💉'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
