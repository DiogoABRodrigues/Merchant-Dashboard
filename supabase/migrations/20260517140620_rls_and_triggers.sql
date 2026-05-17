create or replace function public.get_merchant_id()
returns uuid
language sql
stable
security definer
as $$
  select id from public.merchants where user_id = auth.uid();
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.merchants (user_id, name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

alter table public.merchants enable row level security;

create policy "merchants: select own" on public.merchants for
select using (user_id = auth.uid ());

create policy "merchants: update own" on public.merchants for
update using (user_id = auth.uid ());

alter table public.stores enable row level security;

create policy "stores: select own" on public.stores for
select using (
        merchant_id = public.get_merchant_id ()
    );

create policy "stores: insert own" on public.stores for
insert
with
    check (
        merchant_id = public.get_merchant_id ()
    );

create policy "stores: update own" on public.stores for
update using (
    merchant_id = public.get_merchant_id ()
);

create policy "stores: delete own" on public.stores for delete using (
    merchant_id = public.get_merchant_id ()
);

alter table public.products enable row level security;

create policy "products: select own" on public.products for
select using (
        store_id in (
            select id
            from public.stores
            where
                merchant_id = public.get_merchant_id ()
        )
    );

create policy "products: insert own" on public.products for
insert
with
    check (
        store_id in (
            select id
            from public.stores
            where
                merchant_id = public.get_merchant_id ()
        )
    );

create policy "products: update own" on public.products for
update using (
    store_id in (
        select id
        from public.stores
        where
            merchant_id = public.get_merchant_id ()
    )
);

create policy "products: delete own" on public.products for delete using (
    store_id in (
        select id
        from public.stores
        where
            merchant_id = public.get_merchant_id ()
    )
);