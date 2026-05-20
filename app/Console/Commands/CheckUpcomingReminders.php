<?php

namespace App\Console\Commands;

use App\Models\Reminder;
use App\Notifications\ReminderNotification;
use Illuminate\Console\Command;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class CheckUpcomingReminders extends Command
{
    protected $signature = 'reminders:check';
    protected $description = 'Check upcoming reminders and send notifications';

    public function handle()
    {
        $this->info('Checking upcoming reminders...');
        $today = Carbon::today();
        
        // Fetch all reminders
        $reminders = Reminder::with(['user', 'pet'])->get();

        $notifiedCount = 0;

        foreach ($reminders as $reminder) {
            $reminderDate = Carbon::parse($reminder->date);
            $shouldNotify = false;

            // Check if reminder is for today
            if ($reminderDate->isToday()) {
                $shouldNotify = true;
            } elseif ($reminder->recurring_option !== 'none' && $reminderDate->isPast()) {
                // Check recurring options
                if ($reminder->recurring_option === 'daily') {
                    $shouldNotify = true;
                } elseif ($reminder->recurring_option === 'weekly' && $reminderDate->dayOfWeek === $today->dayOfWeek) {
                    $shouldNotify = true;
                } elseif ($reminder->recurring_option === 'monthly' && $reminderDate->day === $today->day) {
                    $shouldNotify = true;
                } elseif ($reminder->recurring_option === 'yearly' && $reminderDate->month === $today->month && $reminderDate->day === $today->day) {
                    $shouldNotify = true;
                }
            }

            if ($shouldNotify) {
                // To avoid duplicate notifications on the same day, check the notifications table
                $alreadyNotified = DB::table('notifications')
                    ->where('notifiable_id', $reminder->user_id)
                    ->whereDate('created_at', Carbon::today())
                    ->where('data', 'like', '%"reminder_id":' . $reminder->id . '%')
                    ->exists();

                if (!$alreadyNotified) {
                    $reminder->user->notify(new ReminderNotification($reminder));
                    $notifiedCount++;
                }
            }
        }

        $this->info("Successfully sent {$notifiedCount} notifications.");
        return Command::SUCCESS;
    }
}
