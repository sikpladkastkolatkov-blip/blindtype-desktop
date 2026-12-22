-- SNEIS: аккаунты, прогресс и таблица лидеров. Вставьте всё в Supabase -> SQL Editor -> Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 3 and 16),
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_nickname_lower on public.profiles (lower(nickname));

create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.scores (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null,
  mode text not null default 'timed',
  layout text not null check (layout in ('ru','en')),
  wpm int not null check (wpm between 1 and 300),
  accuracy int not null check (accuracy between 0 and 100),
  created_at timestamptz not null default now()
);
create index if not exists scores_board on public.scores (layout, mode, wpm desc);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.scores enable row level security;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select using (true);

drop policy if exists "progress own select" on public.progress;
drop policy if exists "progress own insert" on public.progress;
drop policy if exists "progress own update" on public.progress;
create policy "progress own select" on public.progress for select using (auth.uid() = user_id);
create policy "progress own insert" on public.progress for insert with check (auth.uid() = user_id);
create policy "progress own update" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "scores read" on public.scores;
drop policy if exists "scores insert own" on public.scores;
create policy "scores read" on public.scores for select using (true);
create policy "scores insert own" on public.scores for insert with check (
  auth.uid() = user_id
  and nickname = (select p.nickname from public.profiles p where p.id = auth.uid())
);

-- профиль создаётся автоматически при регистрации
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, nickname)
  values (new.id, coalesce(nullif(trim(new.raw_user_meta_data->>'nickname'), ''), 'user' || substr(new.id::text, 1, 6)));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- свободен ли ник
create or replace function public.nickname_free(p_nick text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.profiles where lower(nickname) = lower(trim(p_nick)));
$$;

-- таблица лидеров: лучший результат каждого игрока в режиме «На время»
create or replace function public.leaderboard(p_layout text default 'ru', p_days int default null)
returns table (nickname text, wpm int, accuracy int, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select t.nickname, t.wpm, t.accuracy, t.created_at from (
    select distinct on (s.user_id) s.nickname, s.wpm, s.accuracy, s.created_at
    from public.scores s
    where s.mode = 'timed' and s.layout = p_layout
      and (p_days is null or s.created_at > now() - make_interval(days => p_days))
    order by s.user_id, s.wpm desc, s.accuracy desc, s.created_at asc
  ) t
  order by t.wpm desc, t.accuracy desc, t.created_at asc
  limit 50;
$$;

grant execute on function public.nickname_free(text) to anon, authenticated;
grant execute on function public.leaderboard(text, int) to anon, authenticated;

-- права доступа к таблицам (в новых проектах Supabase они не выдаются автоматически)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant select, insert, update on public.progress to authenticated;
grant select on public.scores to anon, authenticated;
grant insert on public.scores to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- профиль: аватар, баннер и рамка видны другим игрокам
alter table public.profiles add column if not exists avatar text;
alter table public.profiles add column if not exists banner text;
alter table public.profiles add column if not exists frame text;
grant select on public.profiles to anon, authenticated;
grant update (avatar, banner, frame) on public.profiles to authenticated;
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- статистика игрока видна в его профиле
alter table public.profiles add column if not exists stats jsonb;
grant select on public.profiles to anon, authenticated;
grant update (avatar, banner, frame, stats) on public.profiles to authenticated;
