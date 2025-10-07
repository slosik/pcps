# Portal Pomocy Społecznej - Powiatowe Centrum Pomocy Rodzinie

Aplikacja do zarządzania i wspierania osób potrzebujących pomocy społecznej. Portal umożliwia prezentację historii osób potrzebujących wsparcia, zbiórek pieniężnych oraz zarządzanie danymi przez administratorów.

## Technologie

### Frontend

- **React 19**
- **TypeScript**
- **Vite** - Bundler i dev server
- **TanStack Router** - Router z type safety
- **Tailwind CSS 4** - CSS framework
- **Lucide React** - Ikony SVG

### Backend & Baza danych

- **Express.js** - Serwer API
- **Supabase** - Backend-as-a-Service (PostgreSQL + Auth + Real-time)
- **Resend** - Serwis wysyłania emaili
- **Zod** - Walidacja schematów

## 🛠️ Instalacja i uruchomienie

### Wymagania

- Node.js 18+
- npm lub yarn
- Konto Supabase
- Konto Resend (dla emaili)

### 1. Klonowanie repozytorium

```bash
git clone <repository-url>
cd portal-popr
```

### 2. Instalacja zależności

```bash
npm install
```

### 3. Konfiguracja zmiennych środowiskowych

Utwórz plik `.env` w głównym katalogu:

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Resend (Email)
RESEND_API_KEY=your_resend_api_key
SUPPORT_TO_EMAIL=admin@example.com
SUPPORT_FROM_EMAIL=noreply@example.com

# Environment
NODE_ENV=development
```

### 4. Uruchomienie aplikacji

**Development mode:**

```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend API
npm run api
```

## 🗄️ Baza danych

### Struktura tabel Supabase

#### `kids` - Dzieci potrzebujące pomocy

```sql
- id (int, primary key)
- person_name (text)
- person_age (int, nullable)
- help_type (text)
- description (text)
- money (int, nullable) - cel zbiórki
- current_money (int, nullable) - zebrana kwota
- created_at (timestamp)
```

#### `young_adults` - Młodzi dorośli

```sql
- id (int, primary key)
- person_name (text)
- person_age (int, nullable)
- help_type (text)
- description (text)
- money (int, nullable)
- current_money (int, nullable)
- created_at (timestamp)
```

#### `foster_families` - Rodziny zastępcze

```sql
- id (int, primary key)
- person_name (text)
- person_age (int, nullable)
- help_type (text)
- description (text)
- money (int, nullable)
- current_money (int, nullable)
- created_at (timestamp)
```

## 🔧 API Endpoints

### Email endpoints

- `POST /api/support` - Formularz wsparcia
- `POST /api/contact` - Formularz kontaktowy

### Funkcje API

- Walidacja danych z Zod
- Wysyłanie emaili przez Resend
- Potwierdzenia email dla użytkowników
- Zabezpieczenia przed XSS

## 🌐 Deployment

### Zmienne środowiskowe produkcyjne

```env
NODE_ENV=production
VITE_SUPABASE_URL=your_production_supabase_url
VITE_SUPABASE_ANON_KEY=your_production_supabase_key
RESEND_API_KEY=your_production_resend_key
SUPPORT_TO_EMAIL=your_production_email
SUPPORT_FROM_EMAIL=your_verified_domain
```
