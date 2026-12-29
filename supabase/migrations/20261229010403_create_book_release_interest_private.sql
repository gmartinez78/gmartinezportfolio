create table public.book_release_interests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254 and email=lower(btrim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  book_slug text not null check (book_slug ~ '^[a-z0-9-]{1,90}$'),
  locale text not null check (locale in ('es','en')),
  consent boolean not null check (consent),
  consent_version text not null check (consent_version='2026-12-29-release-only-v1'),
  created_at timestamptz not null default now(),
  notified_at timestamptz null,
  unique (email,book_slug)
);
alter table public.book_release_interests enable row level security;
revoke all on table public.book_release_interests from public, anon, authenticated;
grant select,insert,update,delete on table public.book_release_interests to service_role;
comment on table public.book_release_interests is 'Private book-release interest. Consent is specific to one title; do not use for general marketing. Retain only as necessary to notify and honour withdrawal.';