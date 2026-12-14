-- Christmas special: sale prices round UP to the dollar ($149 at 50% is $75, a 3-pack $225), not down.
--
-- settings.web_sale gets  "round": "up"  (keep it the same as SALE in wpda-hub/src/shopdata.js). Without that key
-- prices still round down. Only the packs = 'single' rule is affected.
--
-- submit_web_order is patched in place: two exact snippets are replaced, everything else is left as it is.

update public.settings set value = value || '{"round":"up"}'::jsonb where key = 'web_sale';

do $mig$
declare
  d text; o1 text; n1 text; o2 text; n2 text;
begin
  select pg_get_functiondef(p.oid) into d
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'submit_web_order';
  if d is null then raise exception 'submit_web_order not found'; end if;
  if position($s$v_sale->>'round'$s$ in d) > 0 then raise notice 'submit_web_order already knows about rounding'; return; end if;

  o1 := $s$floor(pr.single * (1 - v_sale_pct / 100)) * v_pack$s$;
  n1 := $s$(case when coalesce(v_sale->>'round','') = 'up' then ceil(pr.single * (1 - v_sale_pct / 100)) else floor(pr.single * (1 - v_sale_pct / 100)) end) * v_pack$s$;

  o2 := $s$floor(pr.single * (1 - v_prev_pct / 100)) * v_pack$s$;
  n2 := $s$(case when coalesce(v_sale->>'round','') = 'up' then ceil(pr.single * (1 - v_prev_pct / 100)) else floor(pr.single * (1 - v_prev_pct / 100)) end) * v_pack$s$;

  if position(o1 in d) = 0 or position(o2 in d) = 0 then
    raise exception 'submit_web_order has changed; patch it by hand (see the comments in this file)';
  end if;
  d := replace(d, o1, n1); d := replace(d, o2, n2);
  execute d;
end
$mig$;
