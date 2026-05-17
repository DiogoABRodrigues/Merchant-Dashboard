create table public.merchants (
    id uuid primary key default gen_random_uuid (),
    user_id uuid not null references auth.users (id) on delete cascade,
    name text not null,
    created_at timestamptz not null default now(),
    constraint merchants_user_id_key unique (user_id)
);

create table public.stores (
    id uuid primary key default gen_random_uuid (),
    merchant_id uuid not null references public.merchants (id) on delete cascade,
    name text not null,
    street text not null,
    city text not null,
    state text not null,
    zip_code text not null,
    phone text not null,
    timezone text not null default 'UTC',
    is_active boolean not null default true,
    created_at timestamptz not null default now()
);

create table public.products (
    id uuid primary key default gen_random_uuid (),
    store_id uuid not null references public.stores (id) on delete cascade,
    name text not null,
    description text,
    price numeric(10, 2) not null check (price >= 0),
    is_available boolean not null default true,
    created_at timestamptz not null default now()
);