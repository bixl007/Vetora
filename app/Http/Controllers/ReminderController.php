<?php

namespace App\Http\Controllers;

use App\Models\Reminder;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReminderController extends Controller
{
    public function index(Request $request)
    {
        $reminders = $request->user()->reminders()->with('pet')->get();
        $pets = $request->user()->pets()->get();
        return Inertia::render('reminders/index', [
            'reminders' => $reminders,
            'pets' => $pets
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'pet_id' => 'required|exists:pets,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'date' => 'required|date',
            'time' => 'nullable|string', // HH:MM format
            'recurring_option' => 'required|in:none,daily,weekly,monthly,yearly',
            'reminder_type' => 'required|in:feeding,exercise,medication,vet_visit,grooming,vaccination',
            'notification_method' => 'required|in:email,in_app,both',
        ]);

        $pet = $request->user()->pets()->findOrFail($validated['pet_id']);
        
        $request->user()->reminders()->create($validated);

        return redirect()->back()->with('success', 'Reminder scheduled successfully!');
    }

    public function update(Request $request, Reminder $reminder)
    {
        if ($reminder->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'pet_id' => 'required|exists:pets,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'date' => 'required|date',
            'time' => 'nullable|string',
            'recurring_option' => 'required|in:none,daily,weekly,monthly,yearly',
            'reminder_type' => 'required|in:feeding,exercise,medication,vet_visit,grooming,vaccination',
            'notification_method' => 'required|in:email,in_app,both',
        ]);

        $request->user()->pets()->findOrFail($validated['pet_id']);

        $reminder->update($validated);

        return redirect()->back()->with('success', 'Reminder updated successfully!');
    }

    public function destroy(Request $request, Reminder $reminder)
    {
        if ($reminder->user_id !== $request->user()->id) {
            abort(403);
        }

        $reminder->delete();

        return redirect()->back()->with('success', 'Reminder deleted successfully!');
    }
}
