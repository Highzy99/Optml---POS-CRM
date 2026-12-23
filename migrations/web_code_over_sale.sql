-- A discount code that takes more off than the running sale replaces the sale for that order.
--
-- While a sale runs, the price list pauses discount codes. The one exception is a payment link that carries a code
-- bigger than the sale's % (say OPTML50 during a 20% sale): the site prices that order at the normal prices less the
-- code, never on top of the sale prices (LINK_CODE in wpda-hub/src/shop.js). This makes submit_web_order agree, so
-- the order arrives in the POS with a clean price check instead of a mismatch note.
--
-- submit_web_order is patched in place: one block is added just before the lines are re-priced, everything else is
-- left as it is. A code that is not bigger than the sale's % is handled exactly as before.

do $mig$
declare
  d text; anchor text; added text;
begin
  select pg_get_functiondef(p.oid) into d
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'submit_web_order';
  if d is null then raise exception 'submit_web_order not found'; end if;
  if position('a discount code that takes more off than the sale' in d) > 0 then raise notice 'submit_web_order already lets a bigger code replace the sale'; return; end if;

  anchor := $s$  -- re-price every line from the POS price list$s$;
  added := $s$  -- a discount code that takes more off than the sale replaces it for this order: list prices less the code,
  -- never both (the price list does the same for a code that arrives on a payment link)
  begin
    if v_sale_pct > 0 and v_code <> '' and (v_codes->>v_code)::numeric > v_sale_pct then v_sale_pct := 0; v_prev_pct := 0; end if;
  exception when others then null;
  end;

$s$;

  if position(anchor in d) = 0 or position(anchor in d) <> length(d) - position(reverse(anchor) in reverse(d)) - length(anchor) + 2 then
    raise exception 'submit_web_order has changed; patch it by hand (see the comments in this file)';
  end if;
  d := replace(d, anchor, added || anchor);
  execute d;
end
$mig$;
