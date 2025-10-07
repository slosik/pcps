## Struktura

```
backend/
├── config/           # Konfiguracja i zmienne środowiskowe
├── routes/           # Obsługi tras API
├── utils/            # Funkcje narzędziowe i serwisy
├── email-templates/  # Pliki szablonów email
└── server.mjs        # Główny punkt wejścia serwera
```

## Konfiguracja

Backend używa zmiennych środowiskowych do konfiguracji. Zobacz `config/index.mjs` dla wszystkich dostępnych opcji.

Wymagane zmienne środowiskowe:

- `RESEND_API_KEY` - Klucz API dla serwisu email Resend
- `SUPPORT_TO_EMAIL` - Adres email do odbierania zgłoszeń wsparcia

Opcjonalne zmienne środowiskowe:

- `PORT` - Port serwera (domyślnie: 5174)
- `SUPPORT_FROM_EMAIL` - Adres email nadawcy (domyślnie: "onboarding@resend.dev")
- `NODE_ENV` - Tryb środowiska ("production" lub development)

## Endpointy API

### POST /api/support

Obsługuje zgłoszenia wsparcia dla dzieci/podmiotów.

**Ciało żądania:**

```json
{
  "fullName": "string",
  "email": "string",
  "amount": "string (opcjonalnie)",
  "message": "string (opcjonalnie)",
  "entityType": "string (opcjonalnie)",
  "id": "string (opcjonalnie)",
  "title": "string (opcjonalnie)",
  "helpType": "string (opcjonalnie)",
  "description": "string (opcjonalnie)",
  "childDescription": "string (opcjonalnie)"
}
```

### POST /api/contact

Obsługuje ogólne zgłoszenia z formularza kontaktowego.

**Ciało żądania:**

```json
{
  "fullName": "string",
  "email": "string",
  "phone": "string (opcjonalnie)",
  "subject": "string",
  "message": "string"
}
```

### GET /api/health

Endpoint sprawdzający stan serwera.

## Uruchamianie serwera

```bash
npm run api
```

To uruchomi serwer na skonfigurowanym porcie (domyślnie: 5174).

## Szablony email

Szablony email znajdują się w `email-templates/` i obejmują:

- Szablony email wsparcia
- Szablony email kontaktowe
- Szablony email potwierdzenia

Każdy szablon zapewnia zarówno wersje HTML jak i tekstowe dla klientów email.
