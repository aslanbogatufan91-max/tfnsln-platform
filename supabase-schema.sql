-- ============================================================================
-- TFNSLN — SUPABASE VERİTABANI VE DEPOLAMA KURULUMU
-- Bu dosyanın tamamını Supabase Dashboard -> SQL Editor içine yapıştırıp "Run" de.
-- ============================================================================

-- 1. Profiller Tablosu
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_-]{3,24}$'),
  profile_data jsonb not null default '{}'::jsonb,
  is_pro boolean not null default false,
  views_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_username on public.profiles (username);

-- 2. Row Level Security (RLS)
alter table public.profiles enable row level security;

drop policy if exists "Herkes profilleri okuyabilir" on public.profiles;
create policy "Herkes profilleri okuyabilir"
  on public.profiles for select
  using (true);

drop policy if exists "Kullanıcı kendi profilini oluşturabilir" on public.profiles;
create policy "Kullanıcı kendi profilini oluşturabilir"
  on public.profiles for insert
  with check (auth.uid() = id and is_pro = false);

drop policy if exists "Kullanıcı kendi profilini güncelleyebilir" on public.profiles;
create policy "Kullanıcı kendi profilini güncelleyebilir"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 3. Güvenlik: Kullanıcının tarayıcıdan kendini Pro yapmasını engelleyen tetikleyici
-- (Pro yapmak istediğin kullanıcıyı Supabase Dashboard -> Table Editor -> profiles
--  üzerinden is_pro = true yaparak tek tıkla onaylayabilirsin.)
create or replace function public.protect_is_pro()
returns trigger
language plpgsql
security definer
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      new.is_pro := false;
    elsif tg_op = 'UPDATE' then
      new.is_pro := old.is_pro;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_is_pro on public.profiles;
create trigger trg_protect_is_pro
  before insert or update on public.profiles
  for each row execute function public.protect_is_pro();

-- 3b. Görüntülenme Sayacı (Anonim ziyaretçiler sadece +1 artırabilir)
alter table public.profiles add column if not exists views_count integer not null default 0;

create or replace function public.increment_profile_view(target_username text)
returns void
language plpgsql
security definer
as $$
begin
  update public.profiles
  set views_count = coalesce(views_count, 0) + 1
  where username = target_username;
end;
$$;

grant execute on function public.increment_profile_view(text) to anon, authenticated;

-- 4. Görseller için Public Storage Bucket ("media")
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Herkes medya dosyalarını görebilir" on storage.objects;
create policy "Herkes medya dosyalarını görebilir"
  on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "Kullanıcı kendi klasörüne görsel yükleyebilir" on storage.objects;
create policy "Kullanıcı kendi klasörüne görsel yükleyebilir"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'media'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Kullanıcı kendi görsellerini silebilir" on storage.objects;
create policy "Kullanıcı kendi görsellerini silebilir"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'media'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
