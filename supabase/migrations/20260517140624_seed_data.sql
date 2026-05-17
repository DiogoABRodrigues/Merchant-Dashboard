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

  insert into auth.users (
    id, email, encrypted_password, email_confirmed_at,
    created_at, updated_at,
    raw_user_meta_data, raw_app_meta_data,
    is_super_admin, role, aud
  )
  values
    (
      user1_id, 'joao@demo.com',
      '$2a$10$PgjZlYqHtHMQkFBGMgKPguFLsRLncuPRBWnPIB7GFX5ZKNpSGrWZm',
      now(), now(), now(),
      '{"name": "João Silva"}',
      '{"provider":"email","providers":["email"]}',
      false, 'authenticated', 'authenticated'
    ),
    (
      user2_id, 'maria@demo.com',
      '$2a$10$PgjZlYqHtHMQkFBGMgKPguFLsRLncuPRBWnPIB7GFX5ZKNpSGrWZm',
      now(), now(), now(),
      '{"name": "Maria Santos"}',
      '{"provider":"email","providers":["email"]}',
      false, 'authenticated', 'authenticated'
    ),
    (
      user3_id, 'carlos@demo.com',
      '$2a$10$PgjZlYqHtHMQkFBGMgKPguFLsRLncuPRBWnPIB7GFX5ZKNpSGrWZm',
      now(), now(), now(),
      '{"name": "Carlos Ferreira"}',
      '{"provider":"email","providers":["email"]}',
      false, 'authenticated', 'authenticated'
    );

  select id into merchant1_id from public.merchants where user_id = user1_id;
  select id into merchant2_id from public.merchants where user_id = user2_id;
  select id into merchant3_id from public.merchants where user_id = user3_id;

  insert into public.stores (id, merchant_id, name, street, city, state, zip_code, phone, timezone, is_active)
  values
    (store1_id, merchant1_id, 'Tasca do João', 'Rua Augusta 45', 'Lisboa', 'Lisboa', '1100-048', '+351912345678', 'Europe/Lisbon', true),
    (store2_id, merchant1_id, 'Snack Bar Central', 'Av. da Liberdade 120', 'Lisboa', 'Lisboa', '1250-096', '+351912345679', 'Europe/Lisbon', false),
    (store3_id, merchant2_id, 'Cantina da Maria', 'Rua de Santa Catarina 80', 'Porto', 'Porto', '4000-450', '+351931234567', 'Europe/Lisbon', true),
    (store4_id, merchant2_id, 'Café Maravilha', 'Praça da Batalha 12', 'Porto', 'Porto', '4000-101', '+351931234568', 'Europe/Lisbon', true),
    (store5_id, merchant3_id, 'Restaurante Ferreira', 'Rua do Alecrim 33', 'Faro', 'Faro', '8000-282', '+351961234567', 'Europe/Lisbon', true);

  insert into public.products (store_id, name, description, price, is_available)
  values
    (store1_id, 'Francesinha', 'Francesinha tradicional com molho especial', 12.50, true),
    (store1_id, 'Bifanas', 'Bifanas no pão com mostarda', 4.50, true),
    (store1_id, 'Caldo Verde', 'Sopa tradicional portuguesa', 3.00, true),
    (store1_id, 'Pastel de Nata', 'Pastel de nata artesanal', 1.50, false),
    (store2_id, 'Tosta Mista', 'Tosta com fiambre e queijo', 3.50, true),
    (store2_id, 'Sandes de Frango', 'Sandes de frango grelhado', 5.00, true),
    (store3_id, 'Prato do Dia', 'Prato do dia com sopa e sobremesa', 8.50, true),
    (store3_id, 'Bacalhau à Brás', 'Bacalhau à Brás com azeitonas', 11.00, true),
    (store3_id, 'Arroz de Pato', 'Arroz de pato no forno', 10.50, true),
    (store3_id, 'Pudim Flan', 'Pudim flan caseiro', 2.50, true),
    (store4_id, 'Galão', 'Galão com espuma de leite', 1.80, true),
    (store4_id, 'Croissant', 'Croissant de manteiga', 1.20, true),
    (store4_id, 'Torrada', 'Torrada com manteiga', 1.00, true),
    (store5_id, 'Cataplana de Marisco', 'Cataplana com marisco fresco do dia', 22.00, true),
    (store5_id, 'Grelhada Mista', 'Grelhada mista de peixe', 18.00, true),
    (store5_id, 'Açorda de Gambas', 'Açorda tradicional com gambas', 14.00, false);

end $$;