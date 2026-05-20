<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Alex Carter',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
        ]);

        // 1. Create Pets
        $luna = $user->pets()->create([
            'name' => 'Luna',
            'age' => 3,
            'breed' => 'Golden Retriever',
            'type' => 'Dog',
            'gender' => 'female',
            'weight' => 28.50,
            'medical_notes' => 'A bit sensitive to grains. Loves tennis balls. Extremely friendly.',
            'image_path' => null,
        ]);

        $milo = $user->pets()->create([
            'name' => 'Milo',
            'age' => 1,
            'breed' => 'Siamese',
            'type' => 'Cat',
            'gender' => 'male',
            'weight' => 4.20,
            'medical_notes' => 'Loves window watching. High energy.',
            'image_path' => null,
        ]);

        // 2. Create Reminders
        $user->reminders()->create([
            'pet_id' => $luna->id,
            'title' => 'Morning Kibble',
            'description' => '1.5 cups of dry grain-free food',
            'date' => now()->toDateString(),
            'time' => '08:00',
            'recurring_option' => 'daily',
            'reminder_type' => 'feeding',
            'notification_method' => 'in_app',
        ]);

        $user->reminders()->create([
            'pet_id' => $luna->id,
            'title' => 'Evening Walk',
            'description' => '30 min walk around the neighborhood park',
            'date' => now()->toDateString(),
            'time' => '17:00',
            'recurring_option' => 'daily',
            'reminder_type' => 'exercise',
            'notification_method' => 'both',
        ]);

        $user->reminders()->create([
            'pet_id' => $luna->id,
            'title' => 'Rabies Vaccination Booster',
            'description' => 'Schedule appointment at Downtown Vet clinic',
            'date' => now()->addDays(5)->toDateString(),
            'time' => '10:30',
            'recurring_option' => 'none',
            'reminder_type' => 'vaccination',
            'notification_method' => 'both',
        ]);

        $user->reminders()->create([
            'pet_id' => $milo->id,
            'title' => 'Breakfast Wet Food',
            'description' => '1/2 can of salmon wet food',
            'date' => now()->toDateString(),
            'time' => '07:30',
            'recurring_option' => 'daily',
            'reminder_type' => 'feeding',
            'notification_method' => 'in_app',
        ]);

        $user->reminders()->create([
            'pet_id' => $milo->id,
            'title' => 'Brush Fur & Play',
            'description' => '15 mins brush to control shedding',
            'date' => now()->toDateString(),
            'time' => '15:00',
            'recurring_option' => 'daily',
            'reminder_type' => 'grooming',
            'notification_method' => 'in_app',
        ]);

        $user->reminders()->create([
            'pet_id' => $milo->id,
            'title' => 'Annual Health Check',
            'description' => 'Routine checkup and physical exam',
            'date' => now()->addDays(10)->toDateString(),
            'time' => '14:00',
            'recurring_option' => 'none',
            'reminder_type' => 'vet_visit',
            'notification_method' => 'email',
        ]);

        // 3. Create Vaccinations
        $luna->vaccinations()->create([
            'name' => 'DHPP (Distemper, Hepatitis, Parvovirus, Parainfluenza)',
            'date_given' => now()->subMonths(6)->toDateString(),
            'next_due_date' => now()->addMonths(6)->toDateString(),
            'notes' => 'Administered successfully, no adverse reactions.',
        ]);

        $milo->vaccinations()->create([
            'name' => 'FVRCP (Feline Viral Rhinotracheitis, Calicivirus, Panleukopenia)',
            'date_given' => now()->subMonths(1)->toDateString(),
            'next_due_date' => now()->addMonths(11)->toDateString(),
            'notes' => 'Milo was a bit scared but did great.',
        ]);

        // 4. Create Historical Activities to show streaks and high completion rate
        for ($i = 4; $i >= 0; $i--) {
            $date = now()->subDays($i);
            
            // Luna feeding activity
            $user->activities()->create([
                'pet_id' => $luna->id,
                'type' => 'feeding',
                'status' => 'completed',
                'notes' => 'Fed on time.',
                'created_at' => $date,
            ]);

            // Luna walk activity
            $user->activities()->create([
                'pet_id' => $luna->id,
                'type' => 'exercise',
                'status' => 'completed',
                'notes' => '30 min walk completed.',
                'created_at' => $date,
            ]);

            // Milo feeding activity
            $user->activities()->create([
                'pet_id' => $milo->id,
                'type' => 'feeding',
                'status' => 'completed',
                'notes' => 'Finished entire bowl.',
                'created_at' => $date,
            ]);
        }
    }
}
