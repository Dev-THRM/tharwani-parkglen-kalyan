-- =====================================================================
-- Tharwani Parkglen Kalyan — Supabase Blog & Storage Setup
-- Run this ONCE in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =====================================================================

-- 1. Create blogs table
create table if not exists public.blogs (
  id text primary key,
  slug text unique not null,
  category text not null default 'Project Update',
  title text not null,
  date text not null,
  read_time text not null default '3 min read',
  image text not null,
  excerpt text not null default '',
  sections jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('published', 'draft')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for fast public blog reads
create index if not exists idx_blogs_status_created on public.blogs (status, created_at desc);

-- 2. Enable Row Level Security (RLS)
alter table public.blogs enable row level security;

-- Drop old policies if re-running script
drop policy if exists "Public can read published blogs" on public.blogs;
drop policy if exists "Authenticated admins can manage blogs" on public.blogs;

-- Anyone (visitors) can read published blogs
create policy "Public can read published blogs"
  on public.blogs
  for select
  to anon, authenticated
  using (status = 'published' or auth.role() = 'authenticated');

-- Only signed-in admin users can insert / update / delete blogs
create policy "Authenticated admins can manage blogs"
  on public.blogs
  for all
  to authenticated
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 3. Create public Storage bucket for uploaded cover images
insert into storage.buckets (id, name, public)
values ('blog-covers', 'blog-covers', true)
on conflict (id) do nothing;

drop policy if exists "Public can view blog covers" on storage.objects;
drop policy if exists "Authenticated admins can upload blog covers" on storage.objects;
drop policy if exists "Authenticated admins can delete blog covers" on storage.objects;

create policy "Public can view blog covers"
  on storage.objects
  for select
  to public
  using (bucket_id = 'blog-covers');

create policy "Authenticated admins can upload blog covers"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'blog-covers');

create policy "Authenticated admins can delete blog covers"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'blog-covers');

-- 4. Seed the 3 real Tharwani Parkglen blogs (idempotent: safe to re-run)
insert into public.blogs (id, slug, category, title, date, read_time, image, excerpt, sections, status, created_at, updated_at)
values
(
  'kalyan-west-destination',
  'why-kalyan-west-is-becoming-a-preferred-residential-destination-in-mmr',
  'Destination',
  'Why Kalyan West Is Becoming a Preferred Residential Destination in MMR',
  'September 29, 2026',
  '4 min read',
  '/images/project/real-elevation-7.jpg',
  'Kalyan West blends suburban calm with urban accessibility—driven by Kalyan Junction, Metro Line 5, Ring Road expansion, and planned communities near Khadakpada.',
  '[
    {"paragraphs":["Kalyan West has emerged as one of the most promising residential destinations in the Mumbai Metropolitan Region (MMR), attracting homebuyers, investors, and professionals looking for well-connected homes with long-term value. With improving infrastructure, expanding social facilities, and increasing demand for quality housing, the locality is gradually transforming into a preferred choice for modern residential development.","Unlike crowded city locations where affordability and space remain major concerns, Kalyan West offers a balanced lifestyle with better living spaces, convenient connectivity, and access to essential facilities. This growth has encouraged reputed developers to introduce thoughtfully planned residential projects that match the changing expectations of today''s buyers."]},
    {"heading":"Why Homebuyers Are Choosing Kalyan West","paragraphs":["The biggest reason behind the growing popularity of Kalyan West is its strategic location advantage. The area provides a combination of suburban comfort and urban accessibility, making it suitable for families, working professionals, and long-term investors.","Homebuyers today evaluate lifestyle factors such as travel convenience, healthcare access, educational facilities, entertainment options, and future appreciation potential. Residential pockets near Khadakpada have gained attention due to planned developments and improved social infrastructure, with areas surrounding Godrej Hills and Kolivali adding to the overall appeal."]},
    {"heading":"Connectivity Driving Real Estate Growth","paragraphs":["Kalyan West benefits from strong railway connectivity through Kalyan Junction, which connects residents to important parts of Mumbai, Thane, and surrounding employment hubs.","Upcoming infrastructure improvements—including better road networks, proposed Metro Line 5, and the expanding Ring Road corridor—are expected to further enhance travel convenience across MMR and support long-term real estate demand."]},
    {"heading":"Growing Demand for Premium Housing in Kalyan West","paragraphs":["Earlier considered mainly an affordable housing destination, Kalyan West now attracts buyers looking for premium apartments with modern amenities, better planning, and comfortable living environments. Families prefer this location because it provides access to schools, hospitals, shopping destinations, and recreational facilities without the high property prices of crowded city hubs."]}
  ]'::jsonb,
  'published',
  '2026-09-29T10:00:00Z',
  '2026-09-29T10:00:00Z'
),
(
  'kalyan-west-investment-2026',
  'kalyan-west-real-estate-investment-potential-in-2026',
  'Investment',
  'Kalyan West Real Estate Investment Potential in 2026',
  'September 29, 2026',
  '4 min read',
  '/images/project/real-elevation-1.jpg',
  'Evaluating affordability, infrastructure upgrades, Ring Road expansion, and developer credibility behind Kalyan West’s rising long-term residential appeal.',
  '[
    {"paragraphs":["Kalyan West has emerged as one of the promising real estate investment destinations within the Mumbai Metropolitan Region (MMR), attracting homebuyers and investors looking for long-term growth opportunities. The combination of improving infrastructure, strategic connectivity, expanding social facilities, and increasing demand for quality housing has strengthened the appeal of this developing residential market.","For investors evaluating property options in MMR, location growth, developer credibility, construction quality, and future infrastructure development are important factors. Kalyan West offers better affordability compared to established Mumbai suburbs while maintaining connectivity to important employment and lifestyle destinations."]},
    {"heading":"Why Investors Are Looking at Kalyan West","paragraphs":["The real estate market of Kalyan West has transformed significantly over the years. Earlier recognised mainly as an affordable residential location, the area has gradually developed into a preferred housing destination with premium apartments, modern residential communities, and improved infrastructure.","Upcoming transport upgrades—including Metro Line 5 connectivity, enhanced road networks, and the expanding Ring Road corridor—continue to improve regional accessibility and support long-term housing demand."]},
    {"heading":"Infrastructure Development & Future Growth","paragraphs":["Kalyan West has witnessed continuous improvement in residential and commercial infrastructure, offering convenient access to:"],"bullets":["Educational institutions and degree colleges","Multi-speciality healthcare facilities and diagnostic centres","Shopping destinations and everyday retail markets","Entertainment options and multiplexes","Business and employment hubs across Thane & MMR"]},
    {"heading":"Demand for Premium Residential Projects","paragraphs":["Growing neighbourhoods near Khadakpada and Kolivali are contributing to a stronger residential ecosystem. Modern buyers are increasingly searching for homes that offer better lifestyle facilities, efficient layouts, security, and long-term comfort—supporting demand for thoughtfully planned communities like Tharwani Parkglen."]}
  ]'::jsonb,
  'published',
  '2026-09-29T09:00:00Z',
  '2026-09-29T09:00:00Z'
),
(
  '2bhk-vs-3bhk-guide',
  '2-bhk-vs-3-bhk-flats-in-kalyan-west-a-complete-buyer-guide',
  'Buyer Guide',
  '2 BHK vs 3 BHK Flats in Kalyan West: A Complete Buyer Guide',
  'September 29, 2026',
  '5 min read',
  '/images/project/real-twilight-plaza.jpg',
  'A practical breakdown comparing 2 BHK and 3 BHK villa homes across family needs, flexibility, maintenance, and long-term living comfort in Kalyan West.',
  '[
    {"paragraphs":["Choosing between a 2 BHK and 3 BHK flat is one of the most important decisions for homebuyers planning to purchase a residential property in Kalyan West. While both configurations offer comfortable living spaces, the right choice depends on family requirements, lifestyle preferences, budget planning, future needs, and investment goals."]},
    {"heading":"Understanding 2 BHK Flats in Kalyan West","paragraphs":["A 2 BHK apartment is one of the most preferred choices among young families, working professionals, and first-time homebuyers. It offers an ideal balance between affordability and functionality—with two bedrooms, a living area, kitchen space, and utility areas designed for practical everyday living."],"bullets":["Comfortable space for small and medium-sized families","Easier maintenance compared to larger homes","Better affordability within the preferred location","Lower overall ownership expenses","Good rental demand in developing residential areas"]},
    {"heading":"Understanding 3 BHK Flats in Kalyan West","paragraphs":["A 3 BHK apartment is preferred by buyers looking for additional space, premium lifestyle features, and long-term family comfort. The additional bedroom offers flexibility as a guest room, home office, children''s room, or personal retreat."],"bullets":["More spacious interiors for growing families","Better privacy for family members","Additional room flexibility (work-from-home or guest room)","Premium lifestyle experience and long-term value","Higher appeal among luxury upgraders"]},
    {"heading":"Which Configuration Matches Your Lifestyle?","paragraphs":["Before finalising a home, evaluate your daily routine, family size, storage requirements, and future plans. Whether you choose a practical 2 BHK or an expansive 3 BHK near Khadakpada, efficient layouts, natural ventilation, and trusted developer planning make the lasting difference."]}
  ]'::jsonb,
  'published',
  '2026-09-29T08:00:00Z',
  '2026-09-29T08:00:00Z'
)
on conflict (id) do nothing;
