-- Sale prices in the POS (Christmas special, Dec 2026).
--
-- 1. settings.web_sale holds the sale the price list is running, so the POS knows about it:
--      on, name, starts, ends, pct  → % off every retail pack (1, 3, 5) for the whole sale
--      early { pct, ends }          → optional bigger opening deal until its own deadline
--    Keep it the same as SALE in wpda-hub/src/shopdata.js. Wholesale orders and 10-packs are never discounted.
--
-- 2. submit_web_order re-prices every web order from the POS price list. It now applies the same sale, so a
--    sale-price order no longer arrives flagged "prices differ from your list". An order priced in the 30
--    minutes after a stage ends (the page was open across the deadline) is still accepted at the old price.
--
-- The function is patched in place: three exact snippets are replaced and everything else is left as it is.

insert into public.settings (key, value) values ('web_sale', '{
  "on": true,
  "name": "Christmas special",
  "starts": "2026-12-15T00:00:00+10:00",
  "ends": "2026-12-21T23:59:59+10:00",
  "pct": 40,
  "early": { "pct": 50, "ends": "2026-12-18T23:59:59+10:00" }
}'::jsonb)
on conflict (key) do update set value = excluded.value;

do $mig$
declare
  d text; o1 text; n1 text; o2 text; n2 text; o3 text; n3 text;
begin
  select pg_get_functiondef(p.oid) into d
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'submit_web_order';
  if d is null then raise exception 'submit_web_order not found'; end if;
  if position('v_sale_pct' in d) > 0 then raise notice 'submit_web_order already knows about sales'; return; end if;

  o1 := $s$v_client_total numeric; ex record; v_id text; n int; v_payid text; v_token uuid;$s$;
  n1 := o1 || E'\n' || $s$  v_sale jsonb; v_sale_pct numeric := 0; v_prev_pct numeric := 0; v_prev_line numeric;$s$;

  o2 := $s$-- re-price every line from the POS price list$s$;
  n2 := $s$-- the sale the price list is running (settings.web_sale). Retail only: never wholesale orders or 10-packs.
  -- v_sale_pct = the % off right now; v_prev_pct = the stage that ended in the last 30 minutes, still honoured.
  begin
    select value into v_sale from public.settings where key = 'web_sale';
    if v_sale is not null and coalesce((v_sale->>'on')::boolean, false) and not v_wholesale then
      if now() >= (v_sale->>'starts')::timestamptz and now() < (v_sale->>'ends')::timestamptz then
        if v_sale ? 'early' and now() < (v_sale->'early'->>'ends')::timestamptz then v_sale_pct := (v_sale->'early'->>'pct')::numeric;
        else v_sale_pct := (v_sale->>'pct')::numeric; end if;
      end if;
      if v_sale ? 'early' and now() >= (v_sale->'early'->>'ends')::timestamptz and now() < (v_sale->'early'->>'ends')::timestamptz + interval '30 minutes' then
        v_prev_pct := (v_sale->'early'->>'pct')::numeric;
      elsif now() >= (v_sale->>'ends')::timestamptz and now() < (v_sale->>'ends')::timestamptz + interval '30 minutes' then
        v_prev_pct := (v_sale->>'pct')::numeric;
      end if;
    end if;
    if v_sale_pct is null or v_sale_pct <= 0 or v_sale_pct >= 100 then v_sale_pct := 0; end if;
    if v_prev_pct is null or v_prev_pct <= 0 or v_prev_pct >= 100 then v_prev_pct := 0; end if;
  exception when others then v_sale_pct := 0; v_prev_pct := 0;
  end;

  $s$ || o2;

  o3 := $s$v_line := pr.price * v_qty; v_sub := v_sub + v_line; if v_pack = 10 then v_sub10 := v_sub10 + v_line; end if;$s$;
  n3 := $s$v_line := pr.price * v_qty;
      if v_pack <> 10 then
        -- same rounding as the price list: the sale price of a pack is rounded down to the dollar
        if v_sale_pct > 0 then v_line := floor(pr.price * (1 - v_sale_pct / 100)) * v_qty; end if;
        if v_prev_pct > 0 and abs(v_line - v_amount) > 0.5 then
          v_prev_line := floor(pr.price * (1 - v_prev_pct / 100)) * v_qty;
          if abs(v_prev_line - v_amount) <= 0.5 then v_line := v_prev_line; end if;
        end if;
      end if;
      v_sub := v_sub + v_line; if v_pack = 10 then v_sub10 := v_sub10 + v_line; end if;$s$;

  if (length(d) - length(replace(d, o1, ''))) / length(o1) <> 1
  or (length(d) - length(replace(d, o2, ''))) / length(o2) <> 1
  or (length(d) - length(replace(d, o3, ''))) / length(o3) <> 1 then
    raise exception 'submit_web_order has changed since this was written; nothing was changed';
  end if;

  d := replace(d, o1, n1);
  d := replace(d, o2, n2);
  d := replace(d, o3, n3);
  execute d;
end
$mig$;
