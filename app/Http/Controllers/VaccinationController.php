<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use App\Models\Vaccination;
use Illuminate\Http\Request;

class VaccinationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'pet_id' => 'required|exists:pets,id',
            'name' => 'required|string|max:255',
            'date_given' => 'required|date',
            'next_due_date' => 'nullable|date|after_or_equal:date_given',
            'notes' => 'nullable|string',
        ]);

        $pet = $request->user()->pets()->findOrFail($validated['pet_id']);

        $pet->vaccinations()->create($validated);

        return redirect()->back()->with('success', 'Vaccination record added successfully!');
    }

    public function destroy(Request $request, Vaccination $vaccination)
    {
        $pet = $request->user()->pets()->findOrFail($vaccination->pet_id);
        
        $vaccination->delete();

        return redirect()->back()->with('success', 'Vaccination record deleted successfully!');
    }
}
