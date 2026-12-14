-- Christmas special: the % now comes off the single vial only, and a 3-pack or 5-pack is that sale price times the
-- vials in it (Retatrutide 10mg at 50%: $74, $222, $370), never more than the pack's usual price.
--
-- settings.web_sale gets  "packs": "single"  to say so (keep it the same as SALE in wpda-hub/src/shopdata.js).
-- Without that key a sale still takes the % off each pack's own price, as before.
--
-- submit_web_order is patched in place again: three exact snippets are replaced, everything else is left as it is.

update public.settings set value = value || '{"packs":"single"}'::jsonb where key = 'web_sale';

do $mig$
declare
  d text; o1 text; n1 text; o2 text; n2 text; o3 text; n3 text;
begin
  select pg_get_functiondef(p.oid) into d
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'submit_web_order';
  if d is null then raise exception 'submit_web_order not found'; end if;
  if position('pr.single' in d) > 0 then raise notice 'submit_web_order already prices packs from the single'; return; end if;

  o1 := $s$else x.sell10 end as price into pr$s$;
  n1 := $s$else x.sell10 end as price, x.sell1 as single into pr$s$;

  o2 := $s$-- same rounding as the price list: the sale price of a pack is rounded down to the dollar
        if v_sale_pct > 0 then v_line := floor(pr.price * (1 - v_sale_pct / 100)) * v_qty; end if;$s$;
  n2 := $s$-- same rule as the price list. packs = 'single': the % comes off the single vial (rounded down to the dollar) and a
        -- pack is that price times its vials, never more than the pack's usual price. Otherwise the % comes off the pack price.
        if v_sale_pct > 0 then
          v_line := case when coalesce(v_sale->>'packs','') = 'single' and pr.single is not null
                         then least(pr.price, floor(pr.single * (1 - v_sale_pct / 100)) * v_pack)
                         else floor(pr.price * (1 - v_sale_pct / 100)) end * v_qty;
        end if;$s$;

  o3 := $s$v_prev_line := floor(pr.price * (1 - v_prev_pct / 100)) * v_qty;$s$;
  n3 := $s$v_prev_line := case when coalesce(v_sale->>'packs','') = 'single' and pr.single is not null
                              then least(pr.price, floor(pr.single * (1 - v_prev_pct / 100)) * v_pack)
                              else floor(pr.price * (1 - v_prev_pct / 100)) end * v_qty;$s$;

  if position(o1 in d) = 0 or position(o2 in d) = 0 or position(o3 in d) = 0 then
    raise exception 'submit_web_order has changed; patch it by hand (see the comments in this file)';
  end if;
  d := replace(d, o1, n1); d := replace(d, o2, n2); d := replace(d, o3, n3);
  execute d;
end
$mig$;
