# Merchant Dashboard

[🇵🇹 Português](#português) · [🇬🇧 English](#english)

---

## Português

Dashboard para gestão de lojas e produtos numa plataforma de entrega de comida multi-loja.

### Stack

- **Frontend**: Next.js 16 (App Router), React, Tailwind CSS, ShadCN UI
- **Auth**: Supabase Auth
- **Base de dados**: Supabase/PostgreSQL com Row Level Security
- **Deploy**: Vercel

### Setup local

#### Pré-requisitos

- Node.js 18+
- Conta no [Supabase](https://supabase.com)
- Supabase CLI (`npm install supabase --save-dev`)

#### Instalação

1. Clona o repositório:
   ```bash
   git clone <url-do-repo>
   cd merchant-dashboard
   ```

2. Instala as dependências:
   ```bash
   npm install
   ```

3. Cria o ficheiro `.env.local` na raiz:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```
   As chaves encontram-se em **Supabase → Project Settings → API**.

4. Liga ao projeto Supabase:
   ```bash
   npx supabase login
   npx supabase link
   ```

5. Aplica as migrations e seed data:
   ```bash
   npx supabase db reset --linked
   ```
   Este comando aplica todas as migrations por ordem, incluindo o seed com 3 merchants, 5 lojas e 16 produtos de demonstração. Os utilizadores de demo ficam disponíveis automaticamente:
   - `joao@demo.com` / `Demo1234!`
   - `maria@demo.com` / `Demo1234!`
   - `carlos@demo.com` / `Demo1234!`

6. Inicia o servidor:
   ```bash
   npm run dev
   ```

### Design Choices

#### Segurança

**Row Level Security (RLS)** é a linha de defesa principal - cada tabela tem policies explícitas por operação (SELECT, INSERT, UPDATE, DELETE) que garantem que um merchant só acede aos seus próprios dados, independentemente do que o frontend envie. Mesmo que um utilizador manipule requests diretamente à API do Supabase, o RLS bloqueia o acesso.

A função `get_merchant_id()` com `security definer` centraliza a lógica de identificação do merchant, evitando repetição nas policies.

O trigger `handle_new_user` garante que cada utilizador tem sempre um registo em `merchants` criado automaticamente no signup, mantendo consistência entre `auth.users` e a tabela pública sem depender do frontend.

O servidor Next.js usa Server Components e Server Actions para comunicar com o Supabase - a `service_role` key nunca é exposta ao browser. O middleware protege todas as rotas `/dashboard/**` ao nível do servidor.

#### Escalabilidade

O schema foi desenhado para crescer: a relação `merchants → stores → products` suporta facilmente a adição de novas entidades (ex: `orders`, `categories`) sem alterar o schema existente. As foreign keys com `ON DELETE CASCADE` garantem integridade referencial automática.

O uso de `revalidatePath` nas Server Actions em vez de client-side state management mantém os dados sempre sincronizados com a base de dados sem complexidade adicional.

#### Business Rules

- Merchants só acedem aos seus próprios dados - enforced a nível de base de dados via RLS
- Stores são desativadas com soft delete (`is_active = false`) para preservar histórico
- Produtos têm toggle de disponibilidade independente da store
- Validação com Zod tanto no cliente (feedback imediato) como no servidor (segurança)
- As validações de telefone (`+351XXXXXXXXX`) e código postal (`XXXX-XXX`) seguem o formato português, adequado ao contexto do seed data e do mercado-alvo

---

## English

Dashboard for managing stores and products on a multi-store food delivery platform.

### Stack

- **Frontend**: Next.js 16 (App Router), React, Tailwind CSS, ShadCN UI
- **Auth**: Supabase Auth
- **Database**: Supabase/PostgreSQL with Row Level Security
- **Deploy**: Vercel

### Local Setup

#### Prerequisites

- Node.js 18+
- [Supabase](https://supabase.com) account
- Supabase CLI (`npm install supabase --save-dev`)

#### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd merchant-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` at the project root:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```
   Keys are available at **Supabase → Project Settings → API**.

4. Link to your Supabase project:
   ```bash
   npx supabase login
   npx supabase link
   ```

5. Apply migrations and seed data:
   ```bash
   npx supabase db reset --linked
   ```
   This command applies all migrations in order, including the seed with 3 merchants, 5 stores and 16 demo products. Demo users are available immediately:
   - `joao@demo.com` / `Demo1234!`
   - `maria@demo.com` / `Demo1234!`
   - `carlos@demo.com` / `Demo1234!`

6. Start the development server:
   ```bash
   npm run dev
   ```

### Design Choices

#### Security

**Row Level Security (RLS)** is the primary line of defence - every table has explicit policies per operation (SELECT, INSERT, UPDATE, DELETE) ensuring merchants can only access their own data, regardless of what the frontend sends. Even if a user manipulates requests directly against the Supabase API, RLS blocks access at the database level.

The `get_merchant_id()` function with `security definer` centralises merchant identification logic, avoiding repetition across policies.

The `handle_new_user` trigger ensures every user always has a corresponding `merchants` record created automatically on signup, maintaining consistency between `auth.users` and the public table without relying on the frontend.

The Next.js server uses Server Components and Server Actions to communicate with Supabase - the `service_role` key is never exposed to the browser. Middleware protects all `/dashboard/**` routes at the server level.

#### Scalability

The schema is designed to grow: the `merchants → stores → products` relationship easily supports adding new entities (e.g. `orders`, `categories`) without altering the existing schema. Foreign keys with `ON DELETE CASCADE` ensure automatic referential integrity.

Using `revalidatePath` in Server Actions instead of client-side state management keeps data always in sync with the database without additional complexity.

#### Business Rules

- Merchants only access their own data - enforced at the database level via RLS
- Stores are deactivated via soft delete (`is_active = false`) to preserve history
- Products have an availability toggle independent of the store status
- Validation with Zod on both client (immediate feedback) and server (security)
- Phone (`+351XXXXXXXXX`) and zip code (`XXXX-XXX`) validations follow Portuguese formats, consistent with the seed data and target market