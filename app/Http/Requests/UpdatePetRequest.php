<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePetRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // policies handle permission
    }

    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'age' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'breed' => ['sometimes', 'nullable', 'string', 'max:255'],
            'type' => ['sometimes', 'required', 'string', 'max:100'],
            'gender' => ['sometimes', 'required', 'in:male,female,unknown'],
            'weight' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'medical_notes' => ['sometimes', 'nullable', 'string'],
            'image_path' => ['sometimes', 'nullable', 'string'],
        ];
    }
}
