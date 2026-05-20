<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PetController;
use App\Http\Controllers\ReminderController;
use App\Http\Controllers\VaccinationController;
use App\Http\Controllers\ActivityController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    Route::get('docs', function () {
        return Inertia\Inertia::render('docs');
    })->name('docs');
    
    Route::resource('pets', PetController::class);
    Route::resource('reminders', ReminderController::class);
    
    Route::post('vaccinations', [VaccinationController::class, 'store'])->name('vaccinations.store');
    Route::delete('vaccinations/{vaccination}', [VaccinationController::class, 'destroy'])->name('vaccinations.destroy');
    
    Route::get('activities', [ActivityController::class, 'index'])->name('activities.index');
    Route::post('activities', [ActivityController::class, 'store'])->name('activities.store');
    Route::delete('activities/{activity}', [ActivityController::class, 'destroy'])->name('activities.destroy');
});

require __DIR__.'/settings.php';
