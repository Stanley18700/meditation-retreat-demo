-- Counts how much the "talk" function has sent this month, so downloads can never use up the free plan that sign-up needs.
create table app.sent(month date primary key, bytes bigint not null default 0);
alter table app.sent enable row level security;
create function public.talk_bytes(n bigint) returns boolean language plpgsql security definer set search_path='' as $$
declare cap constant bigint := 4000000000; m date := date_trunc('month',now())::date; ok boolean;
begin
  if n is null or n < 1 or n > 4194304 then return false; end if;
  insert into app.sent(month) values(m) on conflict do nothing;
  update app.sent set bytes=bytes+n where month=m and bytes+n<=cap returning true into ok;
  return coalesce(ok,false);
end $$;
revoke all on function public.talk_bytes(bigint) from public,anon,authenticated;
grant execute on function public.talk_bytes(bigint) to service_role;
