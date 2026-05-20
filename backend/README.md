# Pluning Flow Backend

This backend connects your project to Supabase and exposes a bookings API.

## Run locally

1. Install dependencies:

```bash
cd backend
npm install
```

2. Start the server:

```bash
npm run dev
```

3. The API will be available at `http://localhost:3000`.

## Endpoints

- `GET /api/health` - checks backend health
- `GET /api/services` - returns Supabase `services` rows
- `GET /api/bookings` - returns Supabase `bookings` rows
- `POST /api/bookings` - create a new booking

## Supabase tables

Create these tables in your Supabase database:

```sql
create table if not exists services (
  id uuid default gen_random_uuid() primary key,
  slug text not null unique,
  name text not null,
  icon text,
  base_price numeric,
  short text,
  description text,
  created_at timestamptz default now()
);

create table if not exists bookings (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  address text not null,
  notes text,
  time text not null,
  date date not null,
  service_slug text not null references services(slug),
  created_at timestamptz default now()
);
```

## Environment

Copy the Supabase values into `backend/.env`.
