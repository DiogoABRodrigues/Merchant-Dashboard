-- SEED DATA
CREATE EXTENSION IF NOT EXISTS pgcrypto;
-- Corre automaticamente com: npx supabase db reset --linked
-- Não é necessário criar utilizadores manualmente.

do $$
declare
  user1_id uuid := gen_random_uuid();
  user2_id uuid := gen_random_uuid();
  user3_id uuid := gen_random_uuid();
  merchant1_id uuid;
  merchant2_id uuid;
  merchant3_id uuid;
  store1_id uuid := gen_random_uuid();
  store2_id uuid := gen_random_uuid();
  store3_id uuid := gen_random_uuid();
  store4_id uuid := gen_random_uuid();
  store5_id uuid := gen_random_uuid();
begin

  -- Inserir utilizadores directamente em auth.users com hash bcrypt correcto
  insert into auth.users (
  id, instance_id, email, encrypted_password, email_confirmed_at,
  raw_user_meta_data, raw_app_meta_data,
  aud, role, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change
) values
  (
    user1_id,
    '00000000-0000-0000-0000-000000000000',
    'joao@demo.com',
    '$2a$10$8zWaGOxBO7EgdiYUnEpjbO6tX/z6FRtHBYjsnxX/HAo5fuzmBmPLa',
    now(),
    '{"name": "João Silva"}'::jsonb,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    'authenticated',
    'authenticated',
    now(),
    now(),
    '',
    '',
    '',
    ''
  ),
    (
      user2_id, '00000000-0000-0000-0000-000000000000',
      'maria@demo.com',
      '$2a$10$8zWaGOxBO7EgdiYUnEpjbO6tX/z6FRtHBYjsnxX/HAo5fuzmBmPLa',
      now(),
      '{"name": "Maria Santos"}'::jsonb,
      '{"provider": "email", "providers": ["email"]}'::jsonb,
      'authenticated', 'authenticated', now(), now(),
      '', '', '', ''
    ),
    (
      user3_id, '00000000-0000-0000-0000-000000000000',
      'carlos@demo.com',
      '$2a$10$8zWaGOxBO7EgdiYUnEpjbO6tX/z6FRtHBYjsnxX/HAo5fuzmBmPLa',
      now(),
      '{"name": "Carlos Ferreira"}'::jsonb,
      '{"provider": "email", "providers": ["email"]}'::jsonb,
      'authenticated', 'authenticated', now(), now(),
      '', '', '', ''
    );

  -- Inserir identities (necessário para o login funcionar)
  insert into auth.identities (
    id, user_id, provider_id, provider,
    identity_data, created_at, updated_at, last_sign_in_at
  ) values
    (
      gen_random_uuid(), user1_id, 'joao@demo.com', 'email',
      jsonb_build_object('sub', user1_id::text, 'email', 'joao@demo.com'),
      now(), now(), now()
    ),
    (
      gen_random_uuid(), user2_id, 'maria@demo.com', 'email',
      jsonb_build_object('sub', user2_id::text, 'email', 'maria@demo.com'),
      now(), now(), now()
    ),
    (
      gen_random_uuid(), user3_id, 'carlos@demo.com', 'email',
      jsonb_build_object('sub', user3_id::text, 'email', 'carlos@demo.com'),
      now(), now(), now()
    );

  -- O trigger handle_new_user já criou os merchants, buscar os ids
  select id into merchant1_id from public.merchants where user_id = user1_id;
  select id into merchant2_id from public.merchants where user_id = user2_id;
  select id into merchant3_id from public.merchants where user_id = user3_id;

  -- Lojas
  insert into public.stores (id, merchant_id, name, street, city, state, zip_code, phone, timezone, is_active)
  values
    (store1_id, merchant1_id, 'Tasca do João',        'Rua Augusta 45',           'Lisboa', 'Lisboa', '1100-048', '+351912345678', 'Europe/Lisbon', true),
    (store2_id, merchant1_id, 'Snack Bar Central',    'Av. da Liberdade 120',     'Lisboa', 'Lisboa', '1250-096', '+351912345679', 'Europe/Lisbon', false),
    (store3_id, merchant2_id, 'Cantina da Maria',     'Rua de Santa Catarina 80', 'Porto',  'Porto',  '4000-450', '+351931234567', 'Europe/Lisbon', true),
    (store4_id, merchant2_id, 'Café Maravilha',       'Praça da Batalha 12',      'Porto',  'Porto',  '4000-101', '+351931234568', 'Europe/Lisbon', true),
    (store5_id, merchant3_id, 'Restaurante Ferreira', 'Rua do Alecrim 33',        'Faro',   'Faro',   '8000-282', '+351961234567', 'Europe/Lisbon', true);

  -- Produtos
  insert into public.products (store_id, name, description, price, is_available)
  values
    (store1_id, 'Francesinha',         'Francesinha tradicional com molho especial', 12.50, true),
    (store1_id, 'Bifanas',             'Bifanas no pão com mostarda',                 4.50, true),
    (store1_id, 'Caldo Verde',         'Sopa tradicional portuguesa',                 3.00, true),
    (store1_id, 'Pastel de Nata',      'Pastel de nata artesanal',                    1.50, false),
    (store2_id, 'Tosta Mista',         'Tosta com fiambre e queijo',                  3.50, true),
    (store2_id, 'Sandes de Frango',    'Sandes de frango grelhado',                   5.00, true),
    (store3_id, 'Prato do Dia',        'Prato do dia com sopa e sobremesa',            8.50, true),
    (store3_id, 'Bacalhau à Brás',     'Bacalhau à Brás com azeitonas',              11.00, true),
    (store3_id, 'Arroz de Pato',       'Arroz de pato no forno',                     10.50, true),
    (store3_id, 'Pudim Flan',          'Pudim flan caseiro',                           2.50, true),
    (store4_id, 'Galão',               'Galão com espuma de leite',                    1.80, true),
    (store4_id, 'Croissant',           'Croissant de manteiga',                        1.20, true),
    (store4_id, 'Torrada',             'Torrada com manteiga',                         1.00, true),
    (store5_id, 'Cataplana de Marisco','Cataplana com marisco fresco do dia',          22.00, true),
    (store5_id, 'Grelhada Mista',      'Grelhada mista de peixe',                     18.00, true),
    (store5_id, 'Açorda de Gambas',    'Açorda tradicional com gambas',               14.00, false);

end $$;