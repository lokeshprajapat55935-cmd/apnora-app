-- Service category architecture for Apnora.
-- Keeps the marketplace restricted to four categories while allowing each
-- category to grow through sub-services, worker relationships, bookings,
-- notifications, and analytics.

create table if not exists public.categories (
  slug text primary key,
  title text not null,
  short_title text not null,
  description text not null,
  icon text not null,
  image_url text not null,
  visit_charge integer not null default 0 check (visit_charge >= 0),
  starting_price integer not null default 0 check (starting_price >= 0),
  max_price integer not null default 0 check (max_price >= starting_price),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sub_services (
  id text primary key,
  category_slug text not null references public.categories(slug)
    on update cascade on delete restrict,
  label text not null,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.worker_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null,
  city text not null,
  bio text,
  experience_years integer not null default 0 check (experience_years >= 0),
  completed_jobs integer not null default 0 check (completed_jobs >= 0),
  rating numeric(2, 1) not null default 0 check (rating >= 0 and rating <= 5),
  verified boolean not null default false,
  work_gallery text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

create table if not exists public.worker_categories (
  worker_id uuid not null references public.worker_profiles(id)
    on delete cascade,
  category_slug text not null references public.categories(slug)
    on update cascade on delete restrict,
  starting_price integer not null check (starting_price >= 0),
  visit_charge integer not null default 0 check (visit_charge >= 0),
  min_price integer not null check (min_price >= 0),
  max_price integer not null check (max_price >= min_price),
  pricing_type text not null check (
    pricing_type in ('starting_from', 'custom', 'inspection')
  ),
  custom_pricing_note text,
  emergency_available boolean not null default false,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (worker_id, category_slug)
);

create table if not exists public.worker_sub_services (
  worker_id uuid not null references public.worker_profiles(id)
    on delete cascade,
  category_slug text not null,
  sub_service_id text not null references public.sub_services(id)
    on update cascade on delete restrict,
  created_at timestamptz not null default now(),
  primary key (worker_id, sub_service_id),
  foreign key (worker_id, category_slug)
    references public.worker_categories(worker_id, category_slug)
    on update cascade on delete cascade
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users(id) on delete set null,
  worker_id uuid references public.worker_profiles(id) on delete set null,
  category_slug text not null references public.categories(slug)
    on update cascade on delete restrict,
  sub_service_id text not null references public.sub_services(id)
    on update cascade on delete restrict,
  description text not null,
  image_url text,
  status text not null default 'pending' check (
    status in ('pending', 'accepted', 'in_progress', 'completed', 'cancelled')
  ),
  address text not null,
  preferred_date date,
  preferred_time time,
  price_quoted integer check (price_quoted >= 0),
  final_price integer check (final_price >= 0),
  inspection_required boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  type text not null check (
    type in (
      'booking_received',
      'booking_accepted',
      'booking_completed',
      'booking_cancelled',
      'worker_approved'
    )
  ),
  title text not null,
  message text not null,
  category_slug text references public.categories(slug)
    on update cascade on delete set null,
  booking_id uuid references public.bookings(id) on delete cascade,
  worker_id uuid references public.worker_profiles(id) on delete cascade,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists sub_services_category_slug_idx
  on public.sub_services(category_slug);
create index if not exists worker_categories_category_slug_idx
  on public.worker_categories(category_slug);
create index if not exists worker_categories_emergency_idx
  on public.worker_categories(emergency_available);
create index if not exists bookings_category_slug_status_idx
  on public.bookings(category_slug, status);
create index if not exists notifications_category_slug_idx
  on public.notifications(category_slug);

insert into public.categories (
  slug,
  title,
  short_title,
  description,
  icon,
  image_url,
  visit_charge,
  starting_price,
  max_price
) values
  (
    'electrician',
    'Electrician',
    'Electrician',
    'Expert electrical services for wiring, inverter work, switch fitting, fan repair, and light installation.',
    'zap',
    '/images/categories/electrician.svg',
    149,
    149,
    2500
  ),
  (
    'plumber',
    'Plumber',
    'Plumber',
    'Professional plumbing services for pipe leakage, tap repair, fittings, tanks, and drainage issues.',
    'droplets',
    '/images/categories/plumber.svg',
    149,
    149,
    3000
  ),
  (
    'ac-cooler-fan-tv-repair',
    'AC / Cooler / Fan / TV Repair',
    'AC & Appliance Repair',
    'Cooling, fan, installation, and TV repair services with inspection-led pricing.',
    'wind',
    '/images/categories/ac-cooler-fan-tv-repair.svg',
    199,
    199,
    4000
  ),
  (
    'labour',
    'Labour',
    'Labour',
    'Construction, shifting, loading, helper, and daily wage labour services.',
    'hard-hat',
    '/images/categories/labour.svg',
    0,
    499,
    2500
  )
on conflict (slug) do update set
  title = excluded.title,
  short_title = excluded.short_title,
  description = excluded.description,
  icon = excluded.icon,
  image_url = excluded.image_url,
  visit_charge = excluded.visit_charge,
  starting_price = excluded.starting_price,
  max_price = excluded.max_price,
  is_active = true,
  updated_at = now();

insert into public.sub_services (
  id,
  category_slug,
  label,
  description,
  sort_order
) values
  ('fan-repair', 'electrician', 'Fan repair', 'Ceiling, exhaust, and table fan repairs', 10),
  ('switch-fitting', 'electrician', 'Switch fitting', 'New switches, boards, and socket installation', 20),
  ('wiring', 'electrician', 'Wiring', 'Complete house wiring, rewiring, and circuit work', 30),
  ('inverter-work', 'electrician', 'Inverter work', 'Inverter installation, battery replacement, and UPS setup', 40),
  ('light-installation', 'electrician', 'Light installation', 'LED, tube light, and decorative light fitting', 50),
  ('pipe-leakage', 'plumber', 'Pipe leakage', 'Leak detection and pipe repair or replacement', 10),
  ('tap-repair', 'plumber', 'Tap repair', 'Tap replacement, washer change, and mixer repair', 20),
  ('bathroom-fitting', 'plumber', 'Bathroom fitting', 'Shower, commode, basin installation and repair', 30),
  ('tank-fitting', 'plumber', 'Tank fitting', 'Overhead and underground tank installation', 40),
  ('drainage-issue', 'plumber', 'Drainage issue', 'Drain cleaning, blockage removal, and sewer work', 50),
  ('ac-service', 'ac-cooler-fan-tv-repair', 'AC service', 'AC cleaning, maintenance, and repair', 10),
  ('gas-refill', 'ac-cooler-fan-tv-repair', 'Gas refill', 'AC gas charging and leak repair', 20),
  ('cooler-repair', 'ac-cooler-fan-tv-repair', 'Cooler repair', 'Desert and room cooler motor, pump, and pad repair', 30),
  ('fan-repair-appliance', 'ac-cooler-fan-tv-repair', 'Fan repair', 'All types of fan motor and blade repair', 40),
  ('tv-repair', 'ac-cooler-fan-tv-repair', 'TV repair', 'LED, LCD, and smart TV screen and board repair', 50),
  ('installation', 'ac-cooler-fan-tv-repair', 'Installation', 'AC, cooler, and TV mounting and setup', 60),
  ('construction-labour', 'labour', 'Construction labour', 'Masonry, carpentry helpers, and site work', 10),
  ('shifting-labour', 'labour', 'Shifting labour', 'Home and office shifting assistance', 20),
  ('loading-unloading', 'labour', 'Loading / unloading', 'Goods loading and unloading services', 30),
  ('helper', 'labour', 'Helper', 'General helper for shops, warehouses, and events', 40),
  ('daily-wage-work', 'labour', 'Daily wage work', 'Short-term daily wage labour on demand', 50)
on conflict (id) do update set
  category_slug = excluded.category_slug,
  label = excluded.label,
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_active = true,
  updated_at = now();
