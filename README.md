# Vetora 🐾

Vetora is a premium, industry-grade Pet Care Companion and Schedule Tracker designed to simplify pet parenting. With a modern, high-contrast **Neobrutalist** design aesthetic, Vetora allows users to manage multiple pet profiles, schedule recurring care routines, track daily completion rates, and get real-time medical & vaccination alerts.

---

## 🌟 Key Features

- **🐾 Pet Profile Management**: Create profiles for dogs, cats, and other pets. Record key metrics like breed, age, gender, weight, and critical medical notes.
- **📅 Interactive Care Schedules**: A full calendar-driven reminder engine. Schedule routines for feeding, walks, grooming, medication, vaccinations, and veterinary visits.
- **🔄 Smart Completion & Recurrence**: Checking a task off today immediately moves it to your daily Care History log and clears it from the pending schedule. Daily, weekly, monthly, and yearly recurring tasks automatically reappear on their next scheduled dates.
- **🔥 Accountability Streak System**: Track your care metrics with real-time stats including your Current Streak (in days) and Daily Completion Rate.
- **💉 Vaccination & Medical Alerts**: Log vaccine dates and titles. The application automatically triggers and renders warning banners on the dashboard 14 days before boosters are due.
- **🎨 Premium Theme System**: A vibrant, neobrutalist layout utilizing custom-curated pastel colors, bold dark borders, and clean micro-animations supporting both **Light** and **Dark** modes.

---

## 🛠️ Technology Stack

- **Backend**: Laravel 11.x (PHP 8.2+)
- **Frontend**: React 18.x & Inertia.js (Single Page Application architecture)
- **Styling**: Tailwind CSS with custom theme variables for light and dark modes
- **UI Components**: Shadcn UI & Radix UI
- **Icons**: Lucide React
- **Database**: SQLite (configured by default for easy local development)

---

## 🚀 Local Development Setup

Follow these steps to run Vetora locally on your machine.

### Prerequisites

Ensure you have the following installed:
- PHP 8.2 or higher
- Composer
- Node.js (v20.x or higher) & npm
- SQLite (or another database supported by Laravel)

### Installation Steps

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/bixl007/Vetora.git
   cd Vetora
   ```

2. **Configure Environment Variables**:
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   *Note: By default, the `.env` is configured to use a local SQLite database.*

3. **Install PHP Dependencies**:
   ```bash
   composer install
   ```

4. **Install Frontend Dependencies**:
   ```bash
   npm install
   ```

5. **Generate Application Key**:
   ```bash
   php artisan key:generate
   ```

6. **Initialize the Database**:
   Create the SQLite database file (if it doesn't exist) and run migrations along with seeders to populate mock pets and reminders:
   ```bash
   # Create SQLite database file
   touch database/database.sqlite
   
   # Run migrations and seed data
   php artisan migrate:fresh --seed
   ```

7. **Start the Laravel Server**:
   ```bash
   php artisan serve
   ```
   *The server will run on `http://127.0.0.1:8000`.*

8. **Start Vite Dev Server**:
   Open a separate terminal window and run:
   ```bash
   npm run dev
   ```

9. **Log In**:
   Use the default seeded user credentials to log in:
   - **Email**: `test@example.com`
   - **Password**: `password`

---

## 📖 Useful Developer Commands

- **Reset Database & Seeds**:
  ```bash
  php artisan migrate:fresh --seed
  ```
- **Compile Production Assets**:
  ```bash
  npm run build
  ```
- **Code Quality & Formatting**:
  ```bash
  # Format PHP files
  ./vendor/bin/pint
  
  # Format TSX/JS files
  npm run format
  ```
- **Run Automated Tests**:
  ```bash
  php artisan test
  ```

---

## 📄 License

Vetora is open-source software licensed under the [MIT License](LICENSE).
