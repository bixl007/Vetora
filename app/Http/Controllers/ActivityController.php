<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Pet;
use Illuminate\Http\Request;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $activities = $request->user()->activities()->with('pet')->orderBy('created_at', 'desc')->get();
        return response()->json($activities);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'pet_id' => 'required|exists:pets,id',
            'type' => 'required|in:feeding,exercise,medication,vet_visit,grooming,vaccination',
            'status' => 'required|in:pending,completed,skipped',
            'notes' => 'nullable|string',
            'reminder_id' => 'nullable|exists:reminders,id',
        ]);

        $pet = $request->user()->pets()->findOrFail($validated['pet_id']);

        $activity = $request->user()->activities()->create([
            'pet_id' => $pet->id,
            'type' => $validated['type'],
            'status' => $validated['status'],
            'notes' => $validated['notes'] ?? null,
            'reminder_id' => $validated['reminder_id'] ?? null,
        ]);

        return redirect()->back()->with('success', 'Activity tracked successfully!');
    }

    public function destroy(Request $request, Activity $activity)
    {
        if ($activity->user_id !== $request->user()->id) {
            abort(403);
        }

        $activity->delete();

        return redirect()->back()->with('success', 'Activity deleted successfully!');
    }
}
