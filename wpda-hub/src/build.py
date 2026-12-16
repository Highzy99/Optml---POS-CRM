import sys, os, html
base = sys.argv[1] if len(sys.argv) > 1 else 'https://stayoptml.vercel.app'
B = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(B, f), encoding='utf-8').read()
shell = rd('shell.html')
lib = rd('htm-preact-standalone.umd.js')
app = '\n'.join(rd(f) for f in ['shopdata.js', 'shop.js', 'app1.js', 'app2.js', 'app3.js', 'app4.js', 'webdoc.js', 'app5.js'])
js_all = rd('data.js') + rd('logic.js') + app
assert '</script' not in js_all.lower() and '</script' not in lib.lower()
# The POS builds a customer's protocol link from what they bought, so it carries the same SKU → protocol table
# (Proto.MAP in features.js). Stop here if the two have drifted apart.
import re
def sku_table(text, start):
    block = text[text.index(start):]
    return dict((k, (pid, int(i))) for k, pid, i in re.findall(r"(\w+):\s*\['(\w+)',\s*(\d+)\]", block[:block.index('}')]))
site_table = sku_table(rd('shop.js'), 'const SKU_PROTOCOL = {')
pos_table = sku_table(open(os.path.join(B, '..', '..', 'features.js'), encoding='utf-8').read(), '  MAP:{')
assert site_table and site_table == pos_table, 'SKU_PROTOCOL (shop.js) and Proto.MAP (features.js) differ: ' + str(sorted(set(site_table.items()) ^ set(pos_table.items())))

title = 'optml · price list and dosing guide'
desc = 'Research-grade peptides with free bac water, batch-matched certificates and a step-by-step dosing guide for every vial. Order on WhatsApp in under a minute.'

def og_tags(t, d, path, image, alt, canonical=True):
    if not base:
        return ''
    url = base + path
    return '\n'.join(([f'<link rel="canonical" href="{url}">'] if canonical else []) + [
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="optml">',
        f'<meta property="og:title" content="{html.escape(t)}">',
        f'<meta property="og:description" content="{html.escape(d)}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{base}/{image}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        f'<meta property="og:image:alt" content="{html.escape(alt)}">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{html.escape(t)}">',
        f'<meta name="twitter:description" content="{html.escape(d)}">',
        f'<meta name="twitter:image" content="{base}/{image}">',
    ])

def page(og):
    return shell.replace('%%OG%%', og).replace('%%LIB%%', lib).replace('%%DATA%%', rd('data.js')).replace('%%LOGIC%%', rd('logic.js')).replace('%%APP%%', app)

def write(name, out):
    open(os.path.join(B, '..', name), 'w', encoding='utf-8').write(out)
    print('built', name, len(out), 'bytes', 'base=' + (base or '(none)'))

write('index.html', page(og_tags(title, desc, '/', 'og.jpg?v=5', 'optml price list: research-grade peptides, properly tested')))

# protocol.html: the page behind a sent protocol link (/protocol/<id>). Same code, its own preview for chats.
# The link names nobody, so the preview is the same for every protocol. Kept out of search. <base> so the
# site's files resolve from /protocol/<id> as well.
p_title = 'Your protocol · optml'
p_desc = 'Your doses week by week, how to mix and inject, and a tracker to tick off as you go.'
out = page(og_tags(p_title, p_desc, '/protocol', 'og-protocol.jpg?v=1', 'Your protocol from optml', canonical=False))
for old, new in [
    ('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">'),
    (f'<title>{title}</title>', f'<title>{p_title}</title>\n<meta name="robots" content="noindex">'),
    (f'<meta name="description" content="{desc}">', f'<meta name="description" content="{p_desc}">'),
]:
    assert 0 <= out.find(old) < 1500, old   # the page's own head, not the copy inside the web guide template
    out = out.replace(old, new, 1)
write('protocol.html', out)
