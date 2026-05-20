<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PetController extends Controller
{
    public function index(Request $request)
    {
        $pets = $request->user()->pets()->with('vaccinations')->get();
        return Inertia::render('pets/index', [
            'pets' => $pets
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'age' => 'nullable|integer|min:0',
            'breed' => 'nullable|string|max:255',
            'type' => 'required|string|max:100',
            'gender' => 'required|in:male,female,unknown',
            'weight' => 'nullable|numeric|min:0',
            'medical_notes' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('pets', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $request->user()->pets()->create($validated);

        return redirect()->route('pets.index')->with('success', 'Pet added successfully!');
    }

    public function update(Request $request, Pet $pet)
    {
        $this->authorizePet($request->user(), $pet);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'age' => 'nullable|integer|min:0',
            'breed' => 'nullable|string|max:255',
            'type' => 'required|string|max:100',
            'gender' => 'required|in:male,female,unknown',
            'weight' => 'nullable|numeric|min:0',
            'medical_notes' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // Delete old image if it exists
            if ($pet->image_path) {
                $oldPath = str_replace('/storage/', '', $pet->image_path);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image')->store('pets', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $pet->update($validated);

        return redirect()->back()->with('success', 'Pet updated successfully!');
    }

    public function destroy(Request $request, Pet $pet)
    {
        $this->authorizePet($request->user(), $pet);

        if ($pet->image_path) {
            $oldPath = str_replace('/storage/', '', $pet->image_path);
            Storage::disk('public')->delete($oldPath);
        }

        $pet->delete();

        return redirect()->route('pets.index')->with('success', 'Pet deleted successfully!');
    }

    protected function authorizePet($user, $pet)
    {
        if ($pet->user_id !== $user->id) {
            abort(403, 'Unauthorized action.');
        }
    }
}
