-- 18 Mile Forest sign-up. Nobody can read or write these tables directly.
-- Visitors and the office only reach them through the functions below.
create schema if not exists app;
revoke all on schema app from public, anon, authenticated;

create table app.settings(one boolean primary key default true check(one), lim int not null default 2, scope text not null default 'all' check(scope in('all','track')),
  new_max int not null default 2, future boolean not null default true, noshow boolean not null default true,
  trial_today date); -- while testing, the site behaves as if this were today; set to null at launch
create table app.retreats(id text primary key, no int not null, kind text not null check(kind in('new','old','all')), first date not null, last date not null, cap int not null default 120, closed boolean not null default false, opens date, list date not null);
create table app.people(nrc text primary key, name text not null, my text not null default '', father text not null default '', fmy text not null default '', g text not null default '', phone text not null default '', as_type text not null default 'lay', age int, created_at timestamptz not null default now());
create table app.regs(id bigint generated always as identity primary key, retreat text not null references app.retreats, nrc text not null references app.people on update cascade,
  status text not null default 'pending' check(status in('pending','admitted','waitlist','declined','cancelled','attended','noshow','excused')), via text not null default 'web', bus boolean not null default false, why text,
  sent jsonb, phone text not null default '', created_at timestamptz not null default now());
create index on app.regs(nrc); create index on app.regs(retreat);
create table app.yogis(no text primary key, name text not null, father text not null default '', country text not null default '');
create table app.staff(user_id uuid primary key references auth.users on delete cascade, added_at timestamptz not null default now());
create table app.log(id bigint generated always as identity primary key, at timestamptz not null default now(), who uuid, did text not null, detail jsonb);
create table app.tries(at timestamptz not null default now(), what text not null, who text not null);
create index on app.tries(what, who, at);
do $$ declare t text; begin foreach t in array array['settings','retreats','people','regs','yogis','staff','log','tries'] loop execute format('alter table app.%I enable row level security', t); end loop; end $$;

-- small helpers
create function app.today() returns date language sql stable set search_path='' as $$ select greatest((now() at time zone 'Asia/Yangon')::date, (select trial_today from app.settings)) $$;
-- sign-up opens at 9:00 in the morning on the opening day
create function app.is_open(r app.retreats) returns boolean language sql stable set search_path='' as $$ select not r.closed and r.first > app.today() and (r.opens is null or r.opens < app.today() or (r.opens = app.today() and ((select trial_today from app.settings) is not distinct from app.today() or (now() at time zone 'Asia/Yangon')::time >= '09:00'))) $$;
create function app.digits(s text) returns text language sql immutable set search_path='' as $$ select regexp_replace(translate(coalesce(s,''),'၀၁၂၃၄၅၆၇၈၉','0123456789'),'\D','','g') $$;
-- 09..., 959... and +959... are the same phone
create function app.phone(s text) returns text language sql immutable set search_path='' as $$ select regexp_replace(app.digits(s),'^(00)?95(?=9)','0') $$;
create function app.nrc_ok(s text) returns boolean language sql immutable set search_path='' as $$ select coalesce(length(s)<=60 and (s ~ '^([1-9]|1[0-4])/[^()/<>"'']{1,20}\([NEPTYS]\)[0-9]{6}$' or s ~ '^ID:[A-Z0-9-]{5,30}$'),false) $$;
-- false when one connection, or one ID number, has asked too often
create function app.allow(what text, who text, n int, mins int) returns boolean language plpgsql volatile set search_path='' as $$
declare c int; begin
  if random()<0.02 then delete from app.tries where at<now()-interval '1 day'; end if;
  select count(*) into c from app.tries t where t.what=allow.what and t.who=allow.who and t.at>now()-make_interval(mins=>mins);
  if c>=n then return false; end if; insert into app.tries(what,who) values(what,who); return true; end $$;
create function app.ip() returns text language sql stable set search_path='' as $$ select md5(coalesce(h->>'cf-connecting-ip', split_part(h->>'x-forwarded-for',',',1), 'none')) from (select nullif(current_setting('request.headers',true),'')::json h) x $$;
create function app.is_staff() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from app.staff where user_id=(select auth.uid())) $$;

-- the center's rules; the office page shows the same judgement
create function app.judge(p text, rid text) returns jsonb language plpgsql stable set search_path='' as $$
declare s app.settings; r app.retreats; x record; n int:=1; c int; g app.regs; begin
  select * into s from app.settings; select * into r from app.retreats where id=rid;
  select * into g from app.regs where nrc=p and retreat=rid and status in('attended','admitted','pending','waitlist') order by id limit 1;
  if found then return jsonb_build_object('code','dup','status',g.status); end if;
  select count(*) into c from app.regs where nrc=p and status='attended';
  if (r.kind='old' and c<s.new_max) or (r.kind='new' and c>=s.new_max) then return jsonb_build_object('code','kind'); end if;
  for x in select q.id from app.retreats q where q.first<r.first and (s.scope='all' or q.kind=r.kind) order by q.first desc loop
    exit when not exists(select 1 from app.regs where nrc=p and retreat=x.id and (status='attended' or (s.future and status in('admitted','pending')))); n:=n+1; end loop;
  for x in select q.id from app.retreats q where q.first>r.first and (s.scope='all' or q.kind=r.kind) order by q.first loop
    exit when not exists(select 1 from app.regs where nrc=p and retreat=x.id and (status='attended' or (s.future and status in('admitted','pending')))); n:=n+1; end loop;
  if n>=s.lim then return jsonb_build_object('code','streak','n',n); end if;
  if s.noshow then select q.id,q.no into x from app.retreats q where q.first<r.first and (s.scope='all' or q.kind=r.kind) order by q.first desc limit 1;
    if found and exists(select 1 from app.regs where nrc=p and retreat=x.id and status='noshow') then return jsonb_build_object('code','noshow','no',x.no); end if; end if;
  return jsonb_build_object('code','ok','n',n); end $$;
create function app.next_for(p text, rid text, code text) returns text language sql stable set search_path='' as $$
  select q.id from app.retreats q, app.retreats r where r.id=rid and q.id<>rid and not q.closed and q.first>app.today() and (q.first>r.first or code='kind') and app.judge(p,q.id)->>'code'='ok' order by q.first limit 1 $$;

-- what visitors may do
create function public.site_info() returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('today',app.today(),'trial',s.trial_today is not null,'rules',jsonb_build_object('limit',s.lim,'scope',s.scope,'newMax',s.new_max,'future',s.future,'noshow',s.noshow),
   'retreats',(select jsonb_agg(jsonb_build_object('id',r.id,'no',r.no,'kind',r.kind,'start',r.first,'end',r.last,'cap',r.cap,'closed',r.closed or (r.opens<=app.today() and r.first>app.today() and not app.is_open(r)),'opens',r.opens,'list',r.list) order by r.first) from app.retreats r)) from app.settings s $$;
create function public.check_yogi(nrc text, retreat text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare r app.retreats; j jsonb; begin
  if not app.nrc_ok(nrc) then return '{"error":"input"}'; end if; if not app.allow('check',app.ip(),90,10) then return '{"error":"slow"}'; end if;
  select * into r from app.retreats where id=retreat; if not found or not app.is_open(r) then return '{"error":"closed"}'; end if;
  j:=app.judge(nrc,retreat); if j->>'code'='dup' then return '{"code":"dup"}'; end if;
  return j||jsonb_build_object('next',case when j->>'code'<>'ok' then app.next_for(nrc,retreat,j->>'code') end); end $$;
create function public.sign_up(nrc text, retreat text, d jsonb) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare r app.retreats; j jsonb; i bigint; nm text:=btrim(d->>'name'); fa text:=btrim(d->>'father'); ph text:=app.phone(d->>'phone'); ag text:=app.digits(d->>'age'); begin
  if not app.nrc_ok(nrc) or coalesce(length(nm),0) not between 1 and 80 or coalesce(length(fa),0) not between 1 and 80 or length(ph) not between 7 and 15 or length(ag) not between 1 and 3 or ag::int not between 1 and 120
    or coalesce(d->>'g','') not in('m','f') or coalesce(d->>'as','') not in('lay','monk','novice','nun') or coalesce(d->>'agree','')<>'true' then return '{"error":"input"}'; end if;
  if not app.allow('signup',app.ip(),60,10) then return '{"error":"slow"}'; end if;
  perform pg_advisory_xact_lock(hashtextextended(nrc,0));
  select * into r from app.retreats where id=retreat; if not found or not app.is_open(r) then return '{"error":"closed"}'; end if;
  j:=app.judge(nrc,retreat); if j->>'code'<>'ok' then return case when j->>'code'='dup' then '{"code":"dup"}'::jsonb else j||jsonb_build_object('next',app.next_for(nrc,retreat,j->>'code')) end; end if;
  insert into app.people(nrc,name,father,g,phone,as_type,age) values(nrc,nm,fa,d->>'g',ph,d->>'as',ag::int) on conflict do nothing;
  insert into app.regs(retreat,nrc,bus,phone,sent) values(retreat,nrc,coalesce(d->>'bus','')='true',ph,jsonb_build_object('name',nm,'father',fa,'g',d->>'g','as',d->>'as','age',ag::int)) returning id into i;
  return jsonb_build_object('code','ok','id',i,'status','pending'); end $$;
-- an ID number alone shows nothing; the phone given at sign-up is needed too
create function public.my_retreats(nrc text, phone text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare ph text:=app.phone(phone); begin
  if not app.nrc_ok(nrc) or length(ph)<7 then return '{"error":"input"}'; end if;
  if not app.allow('status',app.ip(),60,10) or not app.allow('status-id',md5(nrc),10,60) then return '{"error":"slow"}'; end if;
  return jsonb_build_object('regs',coalesce((select jsonb_agg(jsonb_build_object('id',g.id,'r',g.retreat,'status',g.status) order by g.id) from app.regs g where g.nrc=my_retreats.nrc and app.phone(g.phone)=ph),'[]')); end $$;
create function public.cancel_mine(nrc text, phone text, reg bigint) returns jsonb language plpgsql volatile security definer set search_path='' as $$
begin if not app.allow('cancel',app.ip(),30,10) or not app.allow('cancel-id',md5(coalesce(nrc,'')),10,60) then return '{"error":"slow"}'; end if;
  update app.regs g set status='cancelled' from app.retreats r where g.id=reg and g.nrc=cancel_mine.nrc and length(app.phone(cancel_mine.phone))>=7 and app.phone(g.phone)=app.phone(cancel_mine.phone) and r.id=g.retreat and r.first>app.today() and g.status in('pending','admitted','waitlist');
  if not found then return '{"error":"none"}'; end if; return '{"ok":true}'; end $$;
-- the yogi register: one record, only when number and name both match
create function app.plain(s text) returns text language sql immutable set search_path='' as $$ select regexp_replace(regexp_replace(lower(translate(coalesce(s,''),'၀၁၂၃၄၅၆၇၈၉','0123456789')),'[\s_()၊။.–-]','','g'),'^(ဦး|ဒေါ်|u(?=[a-z]{4})|daw)','') $$;
create function public.find_yogi(no text, name text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare k text:=regexp_replace(upper(translate(coalesce(no,''),'၀၁၂၃၄၅၆၇၈၉','0123456789')),'[^0-9A-Z]','','g'); w text:=app.plain(name); y app.yogis; begin
  if length(k) not between 1 and 12 or length(w) not between 2 and 80 then return '{"error":"input"}'; end if; if not app.allow('yogi',app.ip(),30,10) then return '{"error":"slow"}'; end if;
  select * into y from app.yogis t where ltrim(regexp_replace(upper(t.no),'[^0-9A-Z]','','g'),'0') in (ltrim(k,'0'), ltrim(k,'0')||right(t.no,1)) and ltrim(k,'0')<>'' and w in(app.plain(t.name),app.plain(t.father)) limit 1;
  if not found then return '{"none":true}'; end if; return jsonb_build_object('no',y.no,'name',y.name,'father',y.father,'country',y.country); end $$;

-- what the office may do, after signing in and being on the staff list
create function public.office_load() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin if not app.is_staff() then return '{"error":"staff"}'; end if;
  return public.site_info()||jsonb_build_object('people',coalesce((select jsonb_object_agg(nrc,jsonb_build_object('name',name,'my',my,'father',father,'fmy',fmy,'g',g,'phone',phone,'as',as_type,'age',age)) from app.people),'{}'),
   'regs',coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id',g.id,'r',g.retreat,'p',g.nrc,'status',g.status,'via',g.via,'bus',g.bus,'why',g.why,
     'diff',case when g.sent is not null and g.status in('pending','admitted','waitlist') and (app.plain(g.sent->>'name') not in(app.plain(p.name),app.plain(p.my)) or app.plain(g.sent->>'father') not in(app.plain(p.father),app.plain(p.fmy)) or app.phone(g.phone)<>app.phone(p.phone)) then g.sent||jsonb_build_object('phone',g.phone) end)) order by g.id) from app.regs g join app.people p using(nrc)),'[]')); end $$;
create function public.office_set(ids bigint[], status text, why text default null) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare i bigint; g app.regs; r app.retreats; k int:=0; begin
  if not app.is_staff() then return '{"error":"staff"}'; end if; if status not in('pending','admitted','waitlist','declined','attended','noshow','excused') or cardinality(ids)>500 then return '{"error":"input"}'; end if;
  foreach i in array ids loop
    select * into g from app.regs where id=i; continue when not found; select * into r from app.retreats where id=g.retreat for update;
    if office_set.status='admitted' and g.status<>'admitted' and (select count(*) from app.regs x where x.retreat=g.retreat and x.status='admitted')>=r.cap then return jsonb_build_object('error','full','done',k); end if;
    update app.regs x set status=office_set.status, why=case when office_set.status='pending' then left(nullif(btrim(office_set.why),''),200) else x.why end where x.id=i; k:=k+1;
    insert into app.log(who,did,detail) values((select auth.uid()),'set',jsonb_build_object('reg',i,'from',g.status,'to',office_set.status,'why',office_set.why)); end loop;
  return jsonb_build_object('done',k); end $$;
create function public.office_rule(k text, v text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
begin if not app.is_staff() then return '{"error":"staff"}'; end if;
  if k='limit' and v in('2','3','4') then update app.settings set lim=v::int where one; elsif k='scope' and v in('all','track') then update app.settings set scope=v where one; elsif k='newMax' and v in('1','2','3') then update app.settings set new_max=v::int where one;
  elsif k='future' and v in('true','false') then update app.settings set future=v::boolean where one; elsif k='noshow' and v in('true','false') then update app.settings set noshow=v::boolean where one; else return '{"error":"input"}'; end if;
  insert into app.log(who,did,detail) values((select auth.uid()),'rule',jsonb_build_object(k,v)); return '{"ok":true}'; end $$;
create function public.office_import(retreat text, list jsonb) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare x jsonb; a bigint[]:='{}'; i bigint; bad int:=0; begin
  if not app.is_staff() then return '{"error":"staff"}'; end if; if jsonb_typeof(list)<>'array' or jsonb_array_length(list)>1000 or not exists(select 1 from app.retreats q where q.id=office_import.retreat) then return '{"error":"input"}'; end if;
  for x in select * from jsonb_array_elements(list) loop
    if not app.nrc_ok(x->>'nrc') or coalesce(length(btrim(x->>'name')),0) not between 1 and 80 then bad:=bad+1; continue; end if;
    insert into app.people(nrc,name,father,phone) values(x->>'nrc',btrim(x->>'name'),left(coalesce(btrim(x->>'father'),''),80),left(app.phone(x->>'phone'),15)) on conflict do nothing;
    insert into app.regs(retreat,nrc,via,phone) values(retreat,x->>'nrc','form',left(app.phone(x->>'phone'),15)) returning id into i; a:=a||i; end loop;
  insert into app.log(who,did,detail) values((select auth.uid()),'import',jsonb_build_object('retreat',retreat,'added',cardinality(a))); return jsonb_build_object('ids',to_jsonb(a),'bad',bad); end $$;
-- take the newer name and phone from an application, after the office has checked it
create function public.office_use_new(reg bigint) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare g app.regs; begin if not app.is_staff() then return '{"error":"staff"}'; end if; select * into g from app.regs where id=reg and sent is not null; if not found then return '{"error":"none"}'; end if;
  update app.people p set name=g.sent->>'name',my='',father=g.sent->>'father',fmy='',phone=g.phone,g=g.sent->>'g',as_type=g.sent->>'as',age=(g.sent->>'age')::int where p.nrc=g.nrc;
  insert into app.log(who,did,detail) values((select auth.uid()),'details',jsonb_build_object('reg',reg)); return '{"ok":true}'; end $$;

revoke execute on all functions in schema app from public, anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.site_info(), public.check_yogi(text,text), public.sign_up(text,text,jsonb), public.my_retreats(text,text), public.cancel_mine(text,text,bigint), public.find_yogi(text,text) to anon, authenticated;
grant execute on function public.office_load(), public.office_set(bigint[],text,text), public.office_rule(text,text), public.office_import(text,jsonb), public.office_use_new(bigint) to authenticated;
