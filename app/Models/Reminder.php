<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Reminder extends Model
{
    protected $fillable = [
        'user_id',
        'pet_id',
        'title',
        'description',
        'date',
        'time',
        'recurring_option',
        'reminder_type',
        'notification_method',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pet(): BelongsTo
    {
        return $this->belongsTo(Pet::class);
    }

    public function activities()
    {
        return $this->hasMany(Activity::class);
    }
}
