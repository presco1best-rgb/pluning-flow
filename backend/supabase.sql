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
