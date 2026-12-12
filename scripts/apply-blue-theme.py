"""One-time theme migration. Original brand artwork and tenant palettes are excluded."""
from pathlib import Path
import re,colorsys
ROOT=Path(__file__).resolve().parents[2]
TOKENS='''
  --theme-primary: #1e40af;
  --theme-primary-hover: #1e3a8a;
  --theme-dark: #0b1d3a;
  --theme-ink: #172b4d;
  --theme-muted: #475569;
  --theme-border: #cbd5e1;
  --theme-soft: #eff6ff;
  --theme-page: #f8fafc;
  --theme-on-dark: #f8fafc;
  --theme-dark-muted: #cbdcf5;
  --theme-dark-hover: #18365e;
'''
EXACT={'#285739':'var(--theme-primary)','#047857':'var(--theme-primary)','#065f46':'var(--theme-primary-hover)',
 '#193e29':'var(--theme-primary-hover)','#183e32':'var(--theme-dark)','#173e32':'var(--theme-dark)',
 '#386649':'var(--theme-primary-hover)','#203f33':'var(--theme-ink)','#22392e':'var(--theme-ink)',
 '#234b39':'var(--theme-ink)','#526156':'var(--theme-muted)','#526158':'var(--theme-muted)',
 '#35594b':'var(--theme-dark-hover)','#c1d1c4':'var(--theme-dark-muted)',
 '#e4ece3':'var(--theme-dark-muted)','#dde4d9':'var(--theme-dark-muted)','#cddcbd':'var(--theme-dark-muted)',
 '#faf7ee':'var(--theme-page)','#faf8f0':'var(--theme-page)','#f7f1df':'#ffffff','#efeadd':'var(--theme-soft)',
 '#16724d':'var(--theme-primary)'}
def colour(match):
 value=match.group().lower()
 if value in EXACT:return EXACT[value]
 rgb=[int(value[i:i+2],16)/255 for i in (1,3,5)];h,l,s=colorsys.rgb_to_hls(*rgb)
 if not 55<=h*360<=185:return value
 if len(value)==9:
  rgb=colorsys.hls_to_rgb(216/360,l,s);return '#'+''.join(f'{round(c*255):02x}' for c in rgb)+value[-2:]
 if l>.965:return 'var(--theme-page)'
 if l>.89:return 'var(--theme-soft)'
 if l>.72:return 'var(--theme-border)'
 if l>.58:return '#94a3b8'
 if l>.34:return 'var(--theme-muted)'
 if l>.24:return 'var(--theme-dark-hover)'
 return 'var(--theme-dark)'
def block(match):
 selector,body=match.group(1),match.group(2)
 # Semantic statuses and deliberately selected public template colours are not theme accents.
 if re.search(r'status-tag|success|\.warning|\.error|\.danger|stock-positive|in-stock|\.badge|toast--success|template-|pharmacy-demo',selector,re.I):return match.group()
 return selector+'{'+re.sub(r'#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?\b',colour,body)+'}'
files=['landing-page/app/globals.css','landing-page/app/dispensary.css','admin/app/globals.css','admin/app/demo.css','superadmin/app/globals.css']
for filename in files:
 p=ROOT/filename;s=p.read_text(encoding='utf-8');s=re.sub(r'([^{}]+)\{([^{}]*)\}',block,s)
 if filename in ['landing-page/app/dispensary.css','admin/app/globals.css','superadmin/app/globals.css']:
  s=s.replace(':root {',':root {'+TOKENS,1)
 # Preserve the legacy --green token for independent tenant previews, with a blue platform alias.
 if filename.endswith('globals.css') and not filename.startswith('landing-page'):
  s=s.replace('--green: var(--theme-primary);','--primary: var(--theme-primary);\n  --green: var(--primary);')
 # Focus colour must be clear in the new blue interface.
 s=s.replace('outline: 3px solid #a66b20','outline: 3px solid var(--theme-primary)').replace('outline: 3px solid #9e6222','outline: 3px solid var(--theme-primary)')
 s=s.replace('rgb(24 62 50 /','rgb(20 45 85 /').replace('rgb(15 36 26 /','rgb(20 45 85 /')
 p.write_text(s,encoding='utf-8')
p=ROOT/'frontend/app/globals.css';s=p.read_text(encoding='utf-8').replace('.kemisto-powered:focus-visible { outline: 3px solid #16724d;','.kemisto-powered:focus-visible { outline: 3px solid #1e40af;');p.write_text(s,encoding='utf-8')
# Social artwork uses the new site background/type palette; the embedded SVG logo remains untouched.
p=ROOT/'landing-page/app/opengraph-image.tsx';s=p.read_text(encoding='utf-8').replace('background: "#faf7ee"','background: "#f8fafc"').replace('color: "#183e32"','color: "#172b4d"').replace('color: "#386649"','color: "#1e3a8a"');p.write_text(s,encoding='utf-8')
print('Applied shared blue website tokens; excluded logos, QR artwork, tenant themes and semantic status blocks.')
