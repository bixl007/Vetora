<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use App\Models\Reminder;
use App\Models\Activity;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $today = Carbon::today();
        
        // 1. User's pets
        $pets = $user->pets()->with('vaccinations')->get();
        
        // 2. Today's reminders
        // We'll fetch reminders that match today's date OR are recurring.
        // For simplicity, we match date = today OR recurring != none.
        $allReminders = $user->reminders()
            ->with(['pet', 'activities' => function ($query) use ($today) {
                $query->whereDate('created_at', $today)->where('status', 'completed');
            }])
            ->get();
        
        $todayReminders = $allReminders->filter(function ($reminder) use ($today) {
            // Exclude already completed reminders today
            if ($reminder->activities->isNotEmpty()) {
                return false;
            }

            $reminderDate = Carbon::parse($reminder->date);
            if ($reminderDate->isToday()) {
                return true;
            }
            
            if ($reminder->recurring_option === 'none') {
                return false;
            }
            
            // Check recurring options
            if ($reminderDate->isPast()) {
                if ($reminder->recurring_option === 'daily') {
                    return true;
                }
                if ($reminder->recurring_option === 'weekly' && $reminderDate->dayOfWeek === $today->dayOfWeek) {
                    return true;
                }
                if ($reminder->recurring_option === 'monthly' && $reminderDate->day === $today->day) {
                    return true;
                }
                if ($reminder->recurring_option === 'yearly' && $reminderDate->month === $today->month && $reminderDate->day === $today->day) {
                    return true;
                }
            }
            
            return false;
        })->values();

        // 3. Upcoming medical checkups/vaccinations (vet_visit or vaccination type) in the next 14 days
        $upcomingMedical = $allReminders->filter(function ($reminder) use ($today) {
            $date = Carbon::parse($reminder->date);
            return $date->isAfter($today) && 
                   $date->diffInDays($today) <= 14 && 
                   in_array($reminder->reminder_type, ['vet_visit', 'vaccination']);
        })->values();

        // 4. Recently completed activities (last 10)
        $recentActivities = $user->activities()
            ->with('pet')
            ->where('status', 'completed')
            ->orderBy('created_at', 'desc')
            ->take(10)
            ->get();

        // 5. Calculate completion stats for the past 7 days
        $sevenDaysAgo = Carbon::today()->subDays(7);
        $activitiesLast7Days = $user->activities()
            ->where('created_at', '>=', $sevenDaysAgo)
            ->get();
            
        $totalActivities = $activitiesLast7Days->count();
        $completedActivities = $activitiesLast7Days->where('status', 'completed')->count();
        $completionRate = $totalActivities > 0 ? round(($completedActivities / $totalActivities) * 100) : 100;

        // 6. Calculate consecutive completed activity streak
        $streak = $this->calculateStreak($user);

        return Inertia::render('dashboard', [
            'pets' => $pets,
            'todayReminders' => $todayReminders,
            'upcomingMedical' => $upcomingMedical,
            'recentActivities' => $recentActivities,
            'stats' => [
                'completionRate' => $completionRate,
                'streak' => $streak,
                'totalCompleted' => $user->activities()->where('status', 'completed')->count(),
            ]
        ]);
    }

    protected function calculateStreak($user)
    {
        $completedDates = $user->activities()
            ->where('status', 'completed')
            ->orderBy('created_at', 'desc')
            ->pluck('created_at')
            ->map(function ($date) {
                return $date->toDateString();
            })
            ->unique()
            ->values();

        if ($completedDates->isEmpty()) {
            return 0;
        }

        $streak = 0;
        $currentDate = Carbon::today();

        // If no completed activity today, check yesterday to keep streak alive
        if ($completedDates->first() !== $currentDate->toDateString()) {
            $yesterday = Carbon::yesterday()->toDateString();
            if ($completedDates->first() === $yesterday) {
                $currentDate = Carbon::yesterday();
            } else {
                return 0; // Streak is broken if no completed activity today or yesterday
            }
        }

        foreach ($completedDates as $dateString) {
            if ($dateString === $currentDate->toDateString()) {
                $streak++;
                $currentDate->subDay();
            } else {
                break;
            }
        }

        return $streak;
    }
}
