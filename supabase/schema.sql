-- Create table for application profiles linked to auth.users
create table if not exists ag_profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table ag_profiles enable row level security;

-- Policies
-- Como TODO acesso será feito via Service Role Key (Backend), as policies abaixo são apenas para segurança em profundidade
-- caso algum dia haja acesso direto (o que não está planejado).
create policy "Users can view own profile" 
  on ag_profiles for select 
  using ( auth.uid() = id );

create policy "Users can update own profile" 
  on ag_profiles for update 
  using ( auth.uid() = id );
