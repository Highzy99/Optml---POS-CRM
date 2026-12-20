# optml price list + WPDA guide

The optml price list with the World Peptide Dosage Association guide built in. Customers order on WhatsApp (the message format is the one the CRM's "paste order" parser reads); everything they order becomes their personal guide under My plan: exact draws, mixing, injection sites, a daily tracker and a PDF.

Pages (hash routes): `#/` price list, `#/p/SKU` product (prices, how to use, mix and draw, certificate), `#/order`, `#/guide/mix|measure|inject|sites|store|faq`, `#/plan` (tracker), `#/build` (protocol builder with custom compounds and titrations), `#/coa`, `#/protocols` (every protocol in one list, with PDF export of the ones you tick). `/wholesale` shows wholesale rates including 10-vial packs. Old share links (`#plan=…`, `#p=…`) still open the shared plan. A protocol sent as a web page goes out as a short link, `/protocol/<id>`: the plan is saved in the POS database (`share_protocol`, read back with `get_shared_protocol`) and `protocol.html`, built from the same sources with its own chat preview (`og-protocol.jpg`), rebuilds the guide from it. If saving fails the plan rides in the link (`/protocol#plan=…`).

Live: https://stayoptml.vercel.app (Vercel project `wpda-hub`, root directory `wpda-hub/`).

## Design

The shop page uses the original optml palette (white, #f5f6f7 paper, #222326 ink, goal gradients) and shows products the way stayoptml.com does: a square goal-gradient stage with a + button, goal chip, title, strength pills and price. The + button opens a bottom sheet to pick a pack. To show a product photo on a card, put the image in `assets/products/` and add it to `PRODUCT_PHOTOS` in `src/shopdata.js` (keyed by SKU); cards without one show the goal badge. Product pages use the goal colour as a header block and the cart, checkout and pay pages use the optml ink (black).

## Structure

```
index.html        built single-file app (do not edit by hand)
og.jpg            1200x630 link-preview image
assets/           brand images, box photos, Onest font
src/              editable sources
  shell.html      page shell and all CSS
  data.js         compounds, schedules, guide content (from the original WPDA page)
  logic.js        dose maths: titration ladders, unit conversion, share-link encoding
  shopdata.js     price list: SKUs, prices, certificates, shipping, discount codes
  shop.js         price list, order form and WhatsApp message, certificates
  app1-5.js       product page, guide + body map, builder, PDF document, tracker + router/root
  build.py        bundles everything into ../index.html
```

## Protocol builder extras

- **Price on the protocol.** Each compound in the builder has optional price boxes: vials (defaults to what the protocol takes), original price and protocol price, both per vial. Nothing is filled in from the price list; its prices are shown underneath for reference. The web page and PDF get a "Your price" section with the total and the saving. Stored as `st.prices`, sent in the plan link as `pr`.
- **Syringe or peptide pen.** One switch for the whole plan, or per compound. A pen reads the same units (1 unit = 0.01ml), dials at most 60 units a dose, and primes 2 units before each dose, which the vial counts allow for. Pens get their own supplies (pen, 3ml cartridges, pen needles), filling steps and injection checklist. Stored as `st.method` (`'*'` for the plan, a key for one compound), sent as `me`. Pen numbers are `PEN_*` in `data.js`.
- **Plain-English guide.** `GUIDE` and `PEPTIDE_INFO` in `data.js`: what each compound is and does and what it's studied for. Blends get a card for each peptide inside them, with the goal badge and colours of its `goal` and a short `role` line. The evidence notes (`ev`, `evNote`) are kept in the data but not shown. Shown at the start of each compound in the web page and PDF, and on the product page's About tab. To add the mg of each peptide in Glow or Klow, put it next to the peptide in `GUIDE.glow.parts` / `GUIDE.klow.parts` (as Wolverine and CJC already have).

## Editing

Edit files in `src/`, then run `python3 src/build.py` from this folder and commit `index.html` with your changes. Pushing to `main` redeploys the site.
