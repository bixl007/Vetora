<?php

namespace App\Notifications;

use App\Models\Reminder;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ReminderNotification extends Notification implements ShouldQueue
{
    use Queueable;

    protected $reminder;

    public function __construct(Reminder $reminder)
    {
        $this->reminder = $reminder;
    }

    public function via($notifiable): array
    {
        $channels = [];
        
        if ($this->reminder->notification_method === 'email' || $this->reminder->notification_method === 'both') {
            $channels[] = 'mail';
        }
        
        if ($this->reminder->notification_method === 'in_app' || $this->reminder->notification_method === 'both') {
            $channels[] = 'database';
        }

        return $channels;
    }

    public function toMail($notifiable): MailMessage
    {
        $petName = $this->reminder->pet->name;
        $type = ucfirst($this->reminder->reminder_type);
        
        return (new MailMessage)
            ->subject("Vetora: Caring Reminder for {$petName}!")
            ->greeting("Hello, Pet Parent!")
            ->line("This is a friendly reminder that {$petName} has an upcoming task:")
            ->line("**{$this->reminder->title}** ({$type})")
            ->line($this->reminder->description ? "Notes: {$this->reminder->description}" : "")
            ->line("Scheduled for: " . $this->reminder->date . " at " . ($this->reminder->time ?? 'any time'))
            ->action('View Dashboard', url('/dashboard'))
            ->line('Thank you for keeping your pet happy and healthy!');
    }

    public function toArray($notifiable): array
    {
        return [
            'reminder_id' => $this->reminder->id,
            'pet_id' => $this->reminder->pet_id,
            'pet_name' => $this->reminder->pet->name,
            'title' => $this->reminder->title,
            'reminder_type' => $this->reminder->reminder_type,
            'date' => $this->reminder->date,
            'time' => $this->reminder->time,
            'message' => "Time for {$this->reminder->pet->name}'s {$this->reminder->reminder_type}: {$this->reminder->title}",
        ];
    }
}
