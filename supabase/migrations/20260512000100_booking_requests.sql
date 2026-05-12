-- Booking request system for Apnora marketplace.
-- Enables client-worker request workflow with contact unlock system.

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users(id) on delete cascade,
  worker_id uuid not null references public.worker_profiles(id) on delete cascade,
  category_slug text not null references public.categories(slug) on update cascade on delete restrict,
  sub_service_id text not null references public.sub_services(id) on update cascade on delete restrict,
  
  -- Request details
  description text not null,
  address text not null,
  preferred_date date,
  preferred_time time,
  image_url text,
  
  -- Status management
  status text not null default 'pending' check (
    status in ('pending', 'accepted', 'rejected', 'completed', 'cancelled')
  ),
  
  -- Contact unlock system
  contact_unlocked boolean not null default false,
  contact_unlocked_at timestamptz,
  
  -- Pricing
  price_quoted integer check (price_quoted >= 0),
  final_price integer check (final_price >= 0),
  inspection_required boolean not null default true,
  
  -- Timestamps
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  
  -- Prevent duplicate requests
  unique (client_id, worker_id, status) where (status in ('pending', 'accepted'))
);

-- Add indexes for performance
create index if not exists idx_booking_requests_client_id on public.booking_requests(client_id);
create index if not exists idx_booking_requests_worker_id on public.booking_requests(worker_id);
create index if not exists idx_booking_requests_status on public.booking_requests(status);
create index if not exists idx_booking_requests_created_at on public.booking_requests(created_at desc);

-- RLS policies
alter table public.booking_requests enable row level security;

-- Clients can view their own requests
create policy "Clients can view own booking requests"
  on public.booking_requests for select
  using (auth.uid() = client_id);

-- Workers can view requests sent to them
create policy "Workers can view requests sent to them"
  on public.booking_requests for select
  using (auth.uid() = worker_id);

-- Clients can create requests
create policy "Clients can create booking requests"
  on public.booking_requests for insert
  with check (auth.uid() = client_id);

-- Workers can update requests (accept/reject)
create policy "Workers can update requests sent to them"
  on public.booking_requests for update
  using (auth.uid() = worker_id)
  with check (
    auth.uid() = worker_id and
    status in ('pending', 'accepted') and
    -- Workers can only change status to accepted, rejected, or completed
    (
      (status = 'accepted' and old.status = 'pending') or
      (status = 'rejected' and old.status = 'pending') or
      (status = 'completed' and old.status = 'accepted')
    )
  );

-- Clients can cancel their pending requests
create policy "Clients can cancel own pending requests"
  on public.booking_requests for update
  using (
    auth.uid() = client_id and
    status = 'pending' and
    old.status = 'pending'
  )
  with check (
    auth.uid() = client_id and
    status = 'cancelled' and
    old.status = 'pending'
  );

-- Function to unlock contact information
create or replace function public.unlock_contact_info(
  request_id uuid,
  user_role text
)
returns boolean
language plpgsql
security definer
as $$
declare
  request_record public.booking_requests%rowtype;
  is_authorized boolean := false;
begin
  -- Get the request record
  select * into request_record
  from public.booking_requests
  where id = request_id;
  
  if not found then
    return false;
  end if;
  
  -- Check authorization
  case user_role
    when 'client' then
      is_authorized := auth.uid() = request_record.client_id;
    when 'worker' then
      is_authorized := auth.uid() = request_record.worker_id;
    else
      return false;
  end case;
  
  if not is_authorized then
    return false;
  end if;
  
  -- Only unlock if request is accepted
  if request_record.status != 'accepted' then
    return false;
  end if;
  
  -- Update contact unlock
  update public.booking_requests
  set 
    contact_unlocked = true,
    contact_unlocked_at = now(),
    updated_at = now()
  where id = request_id;
  
  return true;
end;
$$;

-- Function to get phone number for user (only if contact is unlocked)
create or replace function public.get_user_phone_number(
  target_user_id uuid,
  booking_request_id uuid
)
returns text
language plpgsql
security definer
as $$
declare
  request_record public.booking_requests%rowtype;
  user_phone text;
begin
  -- Get the request record
  select * into request_record
  from public.booking_requests
  where id = booking_request_id;
  
  if not found then
    return null;
  end if;
  
  -- Check if contact is unlocked and user is authorized
  if not request_record.contact_unlocked then
    return null;
  end if;
  
  -- Check if current user is part of this booking request
  if auth.uid() != request_record.client_id and auth.uid() != request_record.worker_id then
    return null;
  end if;
  
  -- Get the target user's phone number from their profile
  select 
    case 
      when target_user_id = request_record.client_id then 
        (select raw_user_meta_data->>'phone' from auth.users where id = target_user_id)
      when target_user_id = request_record.worker_id then 
        (select raw_user_meta_data->>'phone' from auth.users where id = target_user_id)
    end
  into user_phone;
  
  return user_phone;
end;
$$;

-- Trigger to automatically update updated_at
create trigger update_booking_requests_updated_at
  before update on public.booking_requests
  for each row
  execute procedure public.handle_updated_at();
