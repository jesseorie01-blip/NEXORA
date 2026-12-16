-- Server-side role helpers and administrator controls

create or replace function public.is_admin(user_id uuid)
returns boolean language sql stable security definer set search_path=public as $$
  select exists (
    select 1 from public.profiles
    where id=$1 and role in ('admin','super_admin','owner','creator') and status='active'
  );
$$;

create or replace function public.is_super_admin(user_id uuid)
returns boolean language sql stable security definer set search_path=public as $$
  select exists (
    select 1 from public.profiles
    where id=$1 and role in ('super_admin','owner','creator') and status='active'
  );
$$;

create or replace function public.current_role()
returns public.app_role language sql stable security definer set search_path=public as $$
  select coalesce((select role from public.profiles where id=auth.uid()),'user'::public.app_role);
$$;

create table if not exists public.account_security (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  two_factor_enabled boolean not null default false,
  failed_login_count integer not null default 0,
  locked_until timestamptz,
  last_login_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint failed_login_nonnegative check (failed_login_count >= 0)
);

create table if not exists public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  requested_at timestamptz not null default now(),
  review_status text not null default 'pending' check (review_status in ('pending','approved','rejected','completed')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  reason text
);

create table if not exists public.security_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  ip_address text,
  created_at timestamptz not null default now()
);

alter table public.account_security enable row level security;
alter table public.account_deletion_requests enable row level security;
alter table public.security_events enable row level security;

create policy "users read own security state" on public.account_security for select using (auth.uid()=user_id);
create policy "admins read account security" on public.account_security for select using (public.is_admin(auth.uid()));
create policy "users manage own deletion request" on public.account_deletion_requests for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "admins review deletion requests" on public.account_deletion_requests for select using (public.is_admin(auth.uid()));
create policy "admins update deletion requests" on public.account_deletion_requests for update using (public.is_super_admin(auth.uid())) with check (public.is_super_admin(auth.uid()));
create policy "users read own security events" on public.security_events for select using (auth.uid()=user_id);
create policy "admins read security events" on public.security_events for select using (public.is_admin(auth.uid()));

create policy "admins read all profiles" on public.profiles for select using (public.is_admin(auth.uid()));
create policy "super admins update profiles" on public.profiles for update using (public.is_super_admin(auth.uid())) with check (public.is_super_admin(auth.uid()));
create policy "admins read all audit logs" on public.audit_logs for select using (public.is_admin(auth.uid()));

create or replace function public.require_admin()
returns void language plpgsql security definer set search_path=public as $$
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'administrator permission required' using errcode='42501';
  end if;
end;
$$;

create or replace function public.require_super_admin()
returns void language plpgsql security definer set search_path=public as $$
begin
  if not public.is_super_admin(auth.uid()) then
    raise exception 'super administrator permission required' using errcode='42501';
  end if;
end;
$$;

create or replace function public.set_account_status(target_user uuid, target_status text)
returns void language plpgsql security definer set search_path=public as $$
begin
  perform public.require_super_admin();
  if target_status not in ('active','disabled','suspended','pending') then
    raise exception 'invalid account status';
  end if;
  update public.profiles set status=target_status,updated_at=now() where id=target_user;
  insert into public.audit_logs(actor_id,action,entity_type,entity_id,metadata)
  values (auth.uid(),'account.status_changed','profile',target_user::text,jsonb_build_object('status',target_status));
end;
$$;
