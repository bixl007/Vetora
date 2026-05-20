<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePetRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Authorization handled via policies
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'age' => ['nullable', 'integer', 'min:0'],
            'breed' => ['nullable', 'string', 'max:255'],
            'type' => ['required', 'string', 'max:100'], // e.g., Dog, Cat
            'gender' => ['required', 'in:male,female,unknown'],
            'weight' => ['nullable', 'numeric', 'min:0'],
            'medical_notes' => ['nullable', 'string'],
            'image_path' => ['nullable', 'string'],
        ];
    }
}
