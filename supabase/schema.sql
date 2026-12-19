-- Run once in the Supabase SQL Editor for this project.
create table if not exists public.practice_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  task text not null check (task in ('task1', 'task2')),
  slug text not null,
  question text not null,
  editions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint practice_posts_editions_array check (
    case when jsonb_typeof(editions) = 'array'
      then jsonb_array_length(editions) <= 3
      else false
    end
  ),
  constraint practice_posts_owner_slug_unique unique (user_id, slug)
);

create index if not exists practice_posts_owner_updated_idx
  on public.practice_posts (user_id, updated_at desc);

alter table public.practice_posts enable row level security;
revoke all on table public.practice_posts from anon, authenticated;
grant select, insert, update, delete on table public.practice_posts to authenticated;

drop policy if exists "Users can read their own practice posts" on public.practice_posts;
create policy "Users can read their own practice posts"
  on public.practice_posts for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own practice posts" on public.practice_posts;
create policy "Users can create their own practice posts"
  on public.practice_posts for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own practice posts" on public.practice_posts;
create policy "Users can update their own practice posts"
  on public.practice_posts for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own practice posts" on public.practice_posts;
create policy "Users can delete their own practice posts"
  on public.practice_posts for delete to authenticated
  using ((select auth.uid()) = user_id);
