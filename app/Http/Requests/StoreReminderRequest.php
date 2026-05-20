<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReminderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // policies handle actual permission
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'date' => ['required', 'date'],
            'time' => ['nullable', 'date_format:H:i'],
            'recurring_option' => ['required', 'in:none,daily,weekly,monthly,yearly'],
            'reminder_type' => ['required', 'in:feeding,exercise,medication,vet_visit,grooming,vaccination'],
            'notification_method' => ['required', 'in:email,in_app,both'],
            'pet_id' => ['required', 'exists:pets,id'],
        ];
    }
}
