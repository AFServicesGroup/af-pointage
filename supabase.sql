-- =====================================================================
--  AF Services Group – Chantiers & Pointage
--  Script d'installation de la base de données (Supabase)
--  À coller en entier dans « SQL Editor » puis cliquer sur « Run ».
--  Le script peut être relancé sans risque (il ne supprime aucune donnée).
-- =====================================================================

-- ---------- 1. Tables ----------
create table if not exists public.ouvriers (
  id         bigint generated always as identity primary key,
  prenom     text not null,
  nom        text not null,
  tel        text not null default '',
  actif      boolean not null default true,
  multi      boolean not null default false,   -- travaille aussi pour Franelst
  camion     boolean not null default false,   -- accès « Transport camion » / bons camions
  created_at timestamptz not null default now()
);

create table if not exists public.ouvrier_pins (
  ouvrier_id bigint primary key references public.ouvriers on delete cascade,
  pin        text not null check (pin ~ '^[0-9]{4}$')
);

create table if not exists public.devices (
  auth_uid   uuid primary key,
  ouvrier_id bigint not null references public.ouvriers on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.login_attempts (
  id         bigint generated always as identity primary key,
  ouvrier_id bigint,
  ok         boolean not null,
  at         timestamptz not null default now()
);

create table if not exists public.admins (
  auth_uid   uuid primary key,
  email      text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_invites (
  email      text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.chantiers (
  id         bigint generated always as identity primary key,
  nom        text not null,
  client     text not null default '',
  adresse    text not null default '',
  ville      text not null default '',
  lat        double precision,
  lng        double precision,
  debut      date,
  fin        date,
  statut     text not null default 'ec' check (statut in ('ec','te')),
  consignes  text not null default '',
  soc        text not null default 'af' check (soc in ('af','fr')),
  createur   bigint references public.ouvriers on delete set null,
  facture    boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.affectations (
  id          bigint generated always as identity primary key,
  ouvrier_id  bigint not null references public.ouvriers on delete cascade,
  date        date not null,
  chantier_id bigint not null references public.chantiers on delete cascade,
  unique (ouvrier_id, date, chantier_id)
);
create index if not exists affectations_date_idx on public.affectations(date);

create table if not exists public.pointages (
  id          bigint generated always as identity primary key,
  ouvrier_id  bigint not null references public.ouvriers on delete cascade,
  type        text not null check (type in ('chantier','trajet','depot','camion','cont_dep','cont_rep','intemperie','maladie','accident')),
  date        date not null,
  debut       time,
  fin         time,
  chantier_id bigint references public.chantiers on delete set null,
  soc         text not null default 'af' check (soc in ('af','fr')),
  note        text not null default '',
  lat         double precision,
  lng         double precision,
  ecart       integer,
  fin_lat     double precision,
  fin_lng     double precision,
  auto        boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists pointages_date_idx on public.pointages(date);
create index if not exists pointages_ouvrier_date_idx on public.pointages(ouvrier_id, date);

create table if not exists public.pointage_bons (
  id          bigint generated always as identity primary key,
  pointage_id bigint not null references public.pointages on delete cascade,
  nom         text not null default '',
  path        text,
  heure       time not null default ((now() at time zone 'Europe/Brussels')::time),
  created_at  timestamptz not null default now()
);

create table if not exists public.medias (
  id          bigint generated always as identity primary key,
  chantier_id bigint not null references public.chantiers on delete cascade,
  ouvrier_id  bigint references public.ouvriers on delete set null,
  date        date not null default ((now() at time zone 'Europe/Brussels')::date),
  heure       time not null default ((now() at time zone 'Europe/Brussels')::time),
  type        text not null check (type in ('photo','note','bon')),
  cat         text not null default 'Info',
  texte       text not null default '',
  path        text,
  created_at  timestamptz not null default now()
);

create table if not exists public.clients (
  id         bigint generated always as identity primary key,
  nom        text not null,
  adresse    text not null default '',
  tel        text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.bons_camions (
  id         bigint generated always as identity primary key,
  num        text unique,
  date       date not null,
  heure      time not null default ((now() at time zone 'Europe/Brussels')::time),
  chauffeur  bigint references public.ouvriers on delete set null,
  camion     text not null,
  client_id  bigint not null references public.clients,
  sens       text not null check (sens in ('liv','enl')),
  matiere    text not null,
  poids_kg   integer not null check (poids_kg > 0),
  rem        text not null default '',
  sign_path  text,
  photos     text[] not null default '{}',
  facture    boolean not null default false,
  modif_at   timestamptz,
  created_at timestamptz not null default now()
);

-- mise à jour déc. 2026 : bons de livraison / d'enlèvement rangés par chantier et par jour
alter table public.pointages drop constraint if exists pointages_type_check;
alter table public.pointages add constraint pointages_type_check check (type in ('chantier','trajet','depot','camion','cont_dep','cont_rep','intemperie','maladie','accident'));
alter table public.medias drop constraint if exists medias_type_check;
alter table public.medias add constraint medias_type_check check (type in ('photo','note','bon'));

-- ---------- 2. Fonctions d'aide ----------
create or replace function public.local_date() returns date
language sql stable as $$ select (now() at time zone 'Europe/Brussels')::date $$;

create or replace function public.local_time() returns time
language sql stable as $$ select date_trunc('minute', now() at time zone 'Europe/Brussels')::time $$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where auth_uid = auth.uid())
$$;

create or replace function public.my_ouvrier() returns bigint
language sql stable security definer set search_path = public as $$
  select d.ouvrier_id from devices d join ouvriers o on o.id = d.ouvrier_id
  where d.auth_uid = auth.uid() and o.actif
$$;

create or replace function public.my_camion() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select camion from ouvriers where id = public.my_ouvrier()), false)
$$;

create or replace function public.my_multi() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select multi from ouvriers where id = public.my_ouvrier()), false)
$$;

create or replace function public.is_absent(p_ouvrier bigint, p_date date) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from pointages where ouvrier_id = p_ouvrier and date = p_date
                 and type in ('intemperie','maladie','accident'))
$$;

-- ---------- 3. Sécurité : qui peut voir / modifier quoi ----------
alter table public.ouvriers       enable row level security;
alter table public.ouvrier_pins   enable row level security;
alter table public.devices        enable row level security;
alter table public.login_attempts enable row level security;
alter table public.admins         enable row level security;
alter table public.admin_invites  enable row level security;
alter table public.chantiers      enable row level security;
alter table public.affectations   enable row level security;
alter table public.pointages      enable row level security;
alter table public.pointage_bons  enable row level security;
alter table public.medias         enable row level security;
alter table public.clients        enable row level security;
alter table public.bons_camions   enable row level security;

do $$
declare r record;
begin
  -- on repart de zéro pour les règles (les données ne sont pas touchées)
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- ouvriers
create policy ouvriers_lire on public.ouvriers for select to authenticated
  using (public.is_admin() or public.my_ouvrier() is not null);
create policy ouvriers_admin on public.ouvriers for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- codes PIN : bureau uniquement
create policy pins_admin on public.ouvrier_pins for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- téléphones connectés
create policy devices_lire on public.devices for select to authenticated
  using (public.is_admin() or auth_uid = auth.uid());
create policy devices_suppr on public.devices for delete to authenticated
  using (public.is_admin() or auth_uid = auth.uid());

-- administrateurs
create policy admins_lire on public.admins for select to authenticated using (public.is_admin());
create policy admins_suppr on public.admins for delete to authenticated using (public.is_admin() and auth_uid <> auth.uid());
create policy invites_admin on public.admin_invites for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- chantiers
create policy chantiers_lire on public.chantiers for select to authenticated
  using (public.is_admin() or public.my_ouvrier() is not null);
create policy chantiers_admin on public.chantiers for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy chantiers_franelst on public.chantiers for insert to authenticated
  with check (soc = 'fr' and createur = public.my_ouvrier() and public.my_multi()
              and statut = 'ec' and facture = false);

-- planning
create policy aff_lire on public.affectations for select to authenticated
  using (public.is_admin() or public.my_ouvrier() is not null);
create policy aff_admin on public.affectations for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy aff_rejoindre on public.affectations for insert to authenticated
  with check (ouvrier_id = public.my_ouvrier() and date = public.local_date());

-- pointages (les ouvriers passent par les fonctions plus bas ; ils ne voient pas les absences)
create policy pt_lire on public.pointages for select to authenticated
  using (public.is_admin()
         or (ouvrier_id = public.my_ouvrier() and type not in ('intemperie','maladie','accident')));
create policy pt_admin on public.pointages for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy bons_lire on public.pointage_bons for select to authenticated
  using (public.is_admin() or exists (select 1 from public.pointages p
         where p.id = pointage_id and p.ouvrier_id = public.my_ouvrier()));
create policy bons_ajout on public.pointage_bons for insert to authenticated
  with check (public.is_admin() or exists (select 1 from public.pointages p
         where p.id = pointage_id and p.ouvrier_id = public.my_ouvrier()));
create policy bons_admin on public.pointage_bons for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- photos & notes de chantier
create policy medias_lire on public.medias for select to authenticated
  using (public.is_admin() or public.my_ouvrier() is not null);
create policy medias_ajout on public.medias for insert to authenticated
  with check (public.is_admin() or ouvrier_id = public.my_ouvrier());
create policy medias_admin on public.medias for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- clients (bons camions)
create policy clients_lire on public.clients for select to authenticated
  using (public.is_admin() or public.my_camion());
create policy clients_ajout on public.clients for insert to authenticated
  with check (public.is_admin() or public.my_camion());
create policy clients_admin on public.clients for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- bons camions
create policy bc_lire on public.bons_camions for select to authenticated
  using (public.is_admin() or chauffeur = public.my_ouvrier());
create policy bc_ajout on public.bons_camions for insert to authenticated
  with check (public.is_admin() or (public.my_camion() and chauffeur = public.my_ouvrier() and facture = false));
create policy bc_corriger on public.bons_camions for update to authenticated
  using (chauffeur = public.my_ouvrier() and facture = false)
  with check (chauffeur = public.my_ouvrier() and facture = false);
create policy bc_admin on public.bons_camions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- numéro automatique BC-2026-001 + traçage des corrections
create or replace function public.bc_avant_ecriture() returns trigger
language plpgsql security definer set search_path = public as $$
declare y text; n int;
begin
  if tg_op = 'INSERT' then
    y := to_char(new.date, 'YYYY');
    perform pg_advisory_xact_lock(hashtext('bc_num_' || y));
    select coalesce(max(substring(num from 9)::int), 0) + 1 into n
      from bons_camions where num like 'BC-' || y || '-%';
    new.num := 'BC-' || y || '-' || lpad(n::text, 3, '0');
    new.modif_at := null;
  else
    new.num := old.num;
    if not public.is_admin() then
      new.chauffeur := old.chauffeur;
      new.facture   := old.facture;
      new.modif_at  := now();
    end if;
  end if;
  return new;
end $$;
drop trigger if exists bc_avant_ecriture on public.bons_camions;
create trigger bc_avant_ecriture before insert or update on public.bons_camions
  for each row execute function public.bc_avant_ecriture();

-- ---------- 4. Fonctions appelées par l'application ----------

-- Liste des noms sur l'écran de connexion (visible sans être connecté)
create or replace function public.liste_connexion()
returns table (id bigint, prenom text, nom text)
language sql stable security definer set search_path = public as $$
  select id, prenom, nom from ouvriers where actif order by prenom, nom
$$;

-- Connexion d'un ouvrier avec son code PIN (5 essais ratés = bloqué 15 minutes)
create or replace function public.connecter_ouvrier(p_ouvrier bigint, p_pin text)
returns json language plpgsql security definer set search_path = public as $$
declare v_ok boolean;
begin
  if auth.uid() is null then raise exception 'non_connecte'; end if;
  if (select count(*) from login_attempts where ouvrier_id = p_ouvrier and not ok
      and at > now() - interval '15 minutes') >= 5 then
    return json_build_object('ok', false, 'erreur', 'trop_essais');
  end if;
  select exists (select 1 from ouvrier_pins pp join ouvriers o on o.id = pp.ouvrier_id
                 where pp.ouvrier_id = p_ouvrier and pp.pin = p_pin and o.actif) into v_ok;
  insert into login_attempts (ouvrier_id, ok) values (p_ouvrier, v_ok);
  -- pas d'exception ici, sinon l'essai raté ne serait pas enregistré
  if not v_ok then return json_build_object('ok', false, 'erreur', 'pin_incorrect'); end if;
  insert into devices (auth_uid, ouvrier_id) values (auth.uid(), p_ouvrier)
    on conflict (auth_uid) do update set ouvrier_id = excluded.ouvrier_id, created_at = now();
  return json_build_object('ok', true);
end $$;

-- Qui suis-je ?
create or replace function public.qui_suis_je()
returns json language plpgsql stable security definer set search_path = public as $$
declare o ouvriers;
begin
  select * into o from ouvriers where id = public.my_ouvrier();
  return json_build_object(
    'admin', public.is_admin(),
    'email', auth.jwt() ->> 'email',
    'anonyme', coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false),
    'peut_devenir_admin', (not exists (select 1 from admins))
         or exists (select 1 from admin_invites where lower(email) = lower(auth.jwt() ->> 'email')),
    'ouvrier', case when o.id is null then null else row_to_json(o) end,
    'absent', case when o.id is null then false else public.is_absent(o.id, public.local_date()) end,
    'aujourdhui', public.local_date(),
    'heure', to_char(public.local_time(), 'HH24:MI')
  );
end $$;

-- Premier administrateur (ou administrateur invité par e-mail)
create or replace function public.devenir_admin()
returns json language plpgsql security definer set search_path = public as $$
declare e text := auth.jwt() ->> 'email';
begin
  if auth.uid() is null or e is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'compte_email_requis';
  end if;
  if exists (select 1 from admins) and not exists (select 1 from admin_invites where lower(email) = lower(e)) then
    raise exception 'non_invite';
  end if;
  insert into admins (auth_uid, email) values (auth.uid(), e) on conflict do nothing;
  delete from admin_invites where lower(email) = lower(e);
  return json_build_object('ok', true);
end $$;

-- Commencer un pointage (l'heure est celle du serveur, pas celle du téléphone)
create or replace function public.commencer_pointage(p_type text, p_chantier bigint, p_soc text,
  p_lat double precision, p_lng double precision, p_ecart integer)
returns pointages language plpgsql security definer set search_path = public as $$
declare me bigint := public.my_ouvrier(); op pointages; r pointages; s text;
begin
  if me is null then raise exception 'non_connecte'; end if;
  if p_type not in ('chantier','trajet','depot','camion','cont_dep','cont_rep') then raise exception 'type_invalide'; end if;
  if p_type in ('camion','cont_dep','cont_rep') and not public.my_camion() then raise exception 'reserve_camion'; end if;
  if p_type = 'chantier' and p_chantier is null then raise exception 'chantier_requis'; end if;
  if public.is_absent(me, public.local_date()) then raise exception 'absent'; end if;
  select * into op from pointages where ouvrier_id = me and fin is null
     and type not in ('intemperie','maladie','accident') order by date desc, debut desc limit 1;
  if op.id is not null then
    if op.type <> 'trajet' and btrim(op.note) = '' then raise exception 'note_requise'; end if;
    update pointages set fin = case when op.date = public.local_date() then greatest(op.debut, public.local_time()) else time '20:30' end,
      auto = (op.date <> public.local_date()) where id = op.id;
  end if;
  s := case when p_chantier is not null then (select soc from chantiers where id = p_chantier)
            when p_soc = 'fr' and public.my_multi() then 'fr' else 'af' end;
  insert into pointages (ouvrier_id, type, date, debut, chantier_id, soc, lat, lng, ecart)
    values (me, p_type, public.local_date(), public.local_time(),
            case when p_type = 'chantier' then p_chantier end, coalesce(s, 'af'), p_lat, p_lng, p_ecart)
    returning * into r;
  return r;
end $$;

-- Terminer le pointage en cours
create or replace function public.terminer_pointage(p_id bigint, p_note text,
  p_lat double precision, p_lng double precision)
returns pointages language plpgsql security definer set search_path = public as $$
declare me bigint := public.my_ouvrier(); r pointages;
begin
  select * into r from pointages where id = p_id and ouvrier_id = me and fin is null;
  if r.id is null then raise exception 'pointage_introuvable'; end if;
  if p_note is not null then r.note := btrim(p_note); end if;
  if r.type <> 'trajet' and btrim(r.note) = '' then raise exception 'note_requise'; end if;
  update pointages set note = r.note, fin = greatest(debut, public.local_time()), fin_lat = p_lat, fin_lng = p_lng
    where id = p_id returning * into r;
  return r;
end $$;

-- Mettre à jour « Qu'as-tu fait ? » / la remarque
create or replace function public.noter_pointage(p_id bigint, p_note text)
returns void language plpgsql security definer set search_path = public as $$
begin
  update pointages set note = coalesce(p_note, '')
   where id = p_id and ouvrier_id = public.my_ouvrier()
     and type not in ('intemperie','maladie','accident') and date >= public.local_date() - 1;
end $$;

-- Un ouvrier marque un chantier comme terminé
create or replace function public.terminer_chantier(p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if public.my_ouvrier() is null and not public.is_admin() then raise exception 'non_connecte'; end if;
  update chantiers set statut = 'te' where id = p_id;
end $$;

-- Clôture automatique des pointages oubliés (20h30)
create or replace function public.cloture_auto()
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  update pointages set fin = greatest(debut, time '20:30'), auto = true
   where fin is null and type not in ('intemperie','maladie','accident')
     and (date < public.local_date() or public.local_time() >= time '20:30');
  get diagnostics n = row_count;
  return n;
end $$;

-- Totaux pour la page « Chantiers » du bureau
create or replace function public.totaux_chantiers()
returns table (chantier_id bigint, ouvrier_id bigint, minutes bigint)
language sql stable security invoker set search_path = public as $$
  select chantier_id, ouvrier_id, round(sum(extract(epoch from (fin - debut)) / 60))::bigint
    from pointages where type = 'chantier' and chantier_id is not null and fin is not null
   group by 1, 2
$$;
create or replace function public.bons_par_chantier()
returns table (chantier_id bigint, n bigint)
language sql stable security invoker set search_path = public as $$
  select p.chantier_id, count(*) from pointage_bons b join pointages p on p.id = b.pointage_id
   where p.chantier_id is not null group by 1
$$;

-- Droits d'exécution
revoke all on function public.liste_connexion()  from public;
grant execute on function public.liste_connexion() to anon, authenticated;
revoke all on function public.connecter_ouvrier(bigint, text) from public, anon;
grant execute on function public.connecter_ouvrier(bigint, text) to authenticated;
revoke all on function public.qui_suis_je() from public, anon;
grant execute on function public.qui_suis_je() to authenticated;
revoke all on function public.devenir_admin() from public, anon;
grant execute on function public.devenir_admin() to authenticated;
revoke all on function public.commencer_pointage(text, bigint, text, double precision, double precision, integer) from public, anon;
grant execute on function public.commencer_pointage(text, bigint, text, double precision, double precision, integer) to authenticated;
revoke all on function public.terminer_pointage(bigint, text, double precision, double precision) from public, anon;
grant execute on function public.terminer_pointage(bigint, text, double precision, double precision) to authenticated;
revoke all on function public.noter_pointage(bigint, text) from public, anon;
grant execute on function public.noter_pointage(bigint, text) to authenticated;
revoke all on function public.terminer_chantier(bigint) from public, anon;
grant execute on function public.terminer_chantier(bigint) to authenticated;
revoke all on function public.cloture_auto() from public, anon, authenticated;
revoke all on function public.totaux_chantiers() from public, anon;
grant execute on function public.totaux_chantiers() to authenticated;
revoke all on function public.bons_par_chantier() from public, anon;
grant execute on function public.bons_par_chantier() to authenticated;

-- ---------- 4b. Facturation par journées de chantier (déc. 2026)
create table if not exists public.factures (
  id          bigint generated always as identity primary key,
  chantier_id bigint not null references public.chantiers on delete cascade,
  ref         text not null default '',
  note        text not null default '',
  created_by  text,
  created_at  timestamptz not null default now()
);
create table if not exists public.factures_jours (
  chantier_id bigint not null references public.chantiers on delete cascade,
  date        date not null,
  facture_id  bigint not null references public.factures on delete cascade,
  primary key (chantier_id, date)          -- une journée ne peut être facturée qu'une seule fois
);
alter table public.factures enable row level security;
alter table public.factures_jours enable row level security;
drop policy if exists factures_admin on public.factures;
drop policy if exists factures_jours_admin on public.factures_jours;
create policy factures_admin on public.factures for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy factures_jours_admin on public.factures_jours for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Journées et heures pas encore facturées, par chantier
create or replace function public.jours_a_facturer()
returns table (chantier_id bigint, jours bigint, minutes bigint)
language sql stable security invoker set search_path = public as $$
  select p.chantier_id, count(distinct p.date), round(sum(extract(epoch from (p.fin - p.debut)) / 60))::bigint
    from pointages p
   where p.type = 'chantier' and p.chantier_id is not null and p.fin is not null
     and not exists (select 1 from factures_jours f where f.chantier_id = p.chantier_id and f.date = p.date)
   group by 1
$$;

-- Marquer des journées comme facturées (refuse une journée déjà facturée)
create or replace function public.facturer_jours(p_chantier bigint, p_dates date[], p_ref text, p_note text)
returns bigint language plpgsql security definer set search_path = public as $$
declare fid bigint;
begin
  if not public.is_admin() then raise exception 'non_autorise'; end if;
  if p_dates is null or array_length(p_dates, 1) is null then raise exception 'aucune_journee'; end if;
  if exists (select 1 from factures_jours where chantier_id = p_chantier and date = any(p_dates)) then
    raise exception 'deja_facture';
  end if;
  insert into factures (chantier_id, ref, note, created_by)
    values (p_chantier, coalesce(p_ref, ''), coalesce(p_note, ''), auth.jwt() ->> 'email') returning id into fid;
  insert into factures_jours (chantier_id, date, facture_id)
    select p_chantier, d, fid from unnest(p_dates) as d;
  return fid;
end $$;

revoke all on function public.jours_a_facturer() from public, anon;
grant execute on function public.jours_a_facturer() to authenticated;
revoke all on function public.facturer_jours(bigint, date[], text, text) from public, anon;
grant execute on function public.facturer_jours(bigint, date[], text, text) to authenticated;

-- ---------- 4c. Transports camion liés au chantier, journées non facturées ----------
-- Transports camion liés au chantier + journées « non facturées » + suppressions bureau (déc. 2026)
alter table public.bons_camions add column if not exists chantier_id bigint references public.chantiers on delete set null;
create index if not exists bons_camions_chantier_idx on public.bons_camions(chantier_id);
alter table public.factures add column if not exists type text not null default 'facture';
do $$ begin
  alter table public.factures add constraint factures_type_chk check (type in ('facture','non'));
exception when duplicate_object then null; end $$;

-- Journées restant à facturer : pointages clôturés OU transports camion, par chantier et par date
drop function if exists public.jours_a_facturer();
create or replace function public.jours_a_facturer()
returns table (chantier_id bigint, jours bigint, minutes bigint, transports bigint)
language sql stable security invoker set search_path = public as $$
  with j as (
    select p.chantier_id, p.date, round(extract(epoch from (p.fin - p.debut)) / 60)::bigint as m, 0 as t
      from pointages p
     where p.type = 'chantier' and p.chantier_id is not null and p.fin is not null
    union all
    select b.chantier_id, b.date, 0, 1
      from bons_camions b where b.chantier_id is not null
  )
  select j.chantier_id, count(distinct j.date), sum(j.m)::bigint, sum(j.t)::bigint
    from j
   where not exists (select 1 from factures_jours f where f.chantier_id = j.chantier_id and f.date = j.date)
   group by 1
$$;

drop function if exists public.facturer_jours(bigint, date[], text, text);
create or replace function public.facturer_jours(p_chantier bigint, p_dates date[], p_ref text, p_note text, p_type text default 'facture')
returns bigint language plpgsql security definer set search_path = public as $$
declare fid bigint;
begin
  if not public.is_admin() then raise exception 'non_autorise'; end if;
  if p_dates is null or array_length(p_dates, 1) is null then raise exception 'aucune_journee'; end if;
  if p_type not in ('facture','non') then raise exception 'type_invalide'; end if;
  if exists (select 1 from factures_jours where chantier_id = p_chantier and date = any(p_dates)) then
    raise exception 'deja_facture';
  end if;
  insert into factures (chantier_id, ref, note, created_by, type)
    values (p_chantier, coalesce(p_ref, ''), coalesce(p_note, ''), auth.jwt() ->> 'email', p_type) returning id into fid;
  insert into factures_jours (chantier_id, date, facture_id)
    select p_chantier, d, fid from unnest(p_dates) as d;
  -- les bons camions de ces journées passent en « facturé » (le chauffeur ne peut plus les corriger)
  if p_type = 'facture' then
    update bons_camions set facture = true where chantier_id = p_chantier and date = any(p_dates);
  end if;
  return fid;
end $$;

create or replace function public.annuler_facture(p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare f factures;
begin
  if not public.is_admin() then raise exception 'non_autorise'; end if;
  select * into f from factures where id = p_id;
  if not found then return; end if;
  if f.type = 'facture' then
    update bons_camions b set facture = false
     where b.chantier_id = f.chantier_id
       and b.date in (select date from factures_jours where facture_id = p_id);
  end if;
  delete from factures where id = p_id;
end $$;

revoke all on function public.jours_a_facturer() from public, anon;
grant execute on function public.jours_a_facturer() to authenticated;
revoke all on function public.facturer_jours(bigint, date[], text, text, text) from public, anon;
grant execute on function public.facturer_jours(bigint, date[], text, text, text) to authenticated;
revoke all on function public.annuler_facture(bigint) from public, anon;
grant execute on function public.annuler_facture(bigint) to authenticated;

-- ---------- 4d. Création de chantiers depuis le téléphone ----------
-- Ouvriers autorisés à créer des chantiers depuis leur téléphone (déc. 2026)
alter table public.ouvriers add column if not exists createur boolean not null default false;
create or replace function public.my_createur() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select createur from ouvriers where id = public.my_ouvrier()), false)
$$;
drop policy if exists chantiers_createur on public.chantiers;
create policy chantiers_createur on public.chantiers for insert to authenticated
  with check (soc = 'af' and createur = public.my_ouvrier() and public.my_createur()
              and statut = 'ec' and facture = false);

-- ---------- 5. Stockage des photos, bons et signatures ----------
insert into storage.buckets (id, name, public)
  values ('fichiers', 'fichiers', false)
  on conflict (id) do nothing;

drop policy if exists "af_fichiers_lire"   on storage.objects;
drop policy if exists "af_fichiers_ajout"  on storage.objects;
drop policy if exists "af_fichiers_suppr"  on storage.objects;
create policy "af_fichiers_lire" on storage.objects for select to authenticated
  using (bucket_id = 'fichiers' and (public.is_admin() or public.my_ouvrier() is not null));
create policy "af_fichiers_ajout" on storage.objects for insert to authenticated
  with check (bucket_id = 'fichiers' and (public.is_admin() or public.my_ouvrier() is not null));
create policy "af_fichiers_suppr" on storage.objects for delete to authenticated
  using (bucket_id = 'fichiers' and public.is_admin());

-- ---------- 6. Clôture automatique toutes les 15 minutes ----------
create extension if not exists pg_cron;
select cron.schedule('af-cloture-auto', '*/15 * * * *', $$select public.cloture_auto()$$);

-- Fin du script. Tout s'est bien passé si vous voyez « Success ».
