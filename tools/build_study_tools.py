#!/usr/bin/env python3
"""Embed the shared study tools and generated search index in standalone HTML.

Run from any directory: python tools/build_study_tools.py [--check]
No external Python dependencies or runtime network requests are needed.
"""
import argparse
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from collections import Counter
from urllib.parse import urlsplit, unquote
import posixpath

ROOT = Path(__file__).resolve().parents[1]
TOOLS = ROOT / 'tools'
CSS = (TOOLS / 'study-tools.css').read_text()
COMMON = (TOOLS / 'study-common.js').read_text()
GUIDE_JS = (TOOLS / 'study-guide.js').read_text()
HOME_JS = (TOOLS / 'study-home.js').read_text()

HOME_PANEL = '''<details class="kb-study-home-search" id="kb-global-search">
<summary id="kb-search-title"><span>Search all guides</span><kbd aria-hidden="true">/</kbd></summary>
<div class="kb-search-body">
<form id="kb-search-form" class="kb-search-controls" role="search">
<label>Search topics<input type="search" id="kb-search" placeholder="e.g. Proxy, volatile, Kafka offset" autocomplete="off" aria-describedby="kb-search-help"></label>
<label>Guide<select id="kb-search-guide"><option value="">All guides</option></select></label>
<label>Learning level<select id="kb-search-level"><option value="">All levels</option><option value="1">Recall</option><option value="2">Reconstruct</option><option value="3">Master</option></select></label>
</form>
<p id="kb-search-help" class="kb-search-meta">Search section titles, subheadings and quick revision cues. Press / to focus search.</p>
<p id="kb-search-status" class="kb-search-status" role="status" aria-live="polite"></p><div id="kb-results" class="kb-results"></div>
<button type="button" id="kb-search-more" class="kb-study-button kb-search-more" hidden>Show more results</button>
</div></details>
'''
PROGRESS_PANEL = '''<section class="kb-study-dashboard" aria-labelledby="kb-progress-title">
<div><h2 id="kb-progress-title">Revision progress</h2><p id="kb-overall-count" class="kb-overall-count" aria-live="polite">0 topics reviewed</p><progress id="kb-overall-meter" class="kb-study-meter" value="0" max="88" aria-label="Overall revision progress"></progress><p id="kb-storage-status" class="kb-search-meta">Progress and saved topics stay in this browser.</p></div>
<details><summary id="kb-saved-summary">Saved topics (0)</summary><div id="kb-saved-list"></div></details>
</section>
'''
def text(fragment):
    class Reader(HTMLParser):
        def __init__(self): super().__init__(); self.parts = []
        def handle_data(self, d): self.parts.append(d)
    parser = Reader(); parser.feed(fragment)
    return ' '.join(''.join(parser.parts).split())

def clean(s):
    s = re.sub(r'/\* KB-STUDY-CSS:START \*/.*?/\* KB-STUDY-CSS:END \*/\n?', '', s, flags=re.S)
    s = re.sub(r'<!-- KB-STUDY-(?:HOME|PROGRESS|LINK|SCRIPTS):START -->.*?<!-- KB-STUDY-(?:HOME|PROGRESS|LINK|SCRIPTS):END -->\n?', '', s, flags=re.S)
    return s

def marker(kind, value):
    return f'<!-- KB-STUDY-{kind}:START -->\n{value}\n<!-- KB-STUDY-{kind}:END -->\n'

def json_script(id, value):
    # Escape markup characters even in user-provided study headings.
    encoded = json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')
    return f'<script type="application/json" id="{id}">{encoded}</script>'

def style(s):
    return s.replace('</style>', '/* KB-STUDY-CSS:START */\n'+CSS+'/* KB-STUDY-CSS:END */\n</style>',1)

def script(s, specific, meta):
    bundle = meta + '\n<script>\n'+COMMON+'\n'+specific+'\n</script>'
    return s.replace('</body>', marker('SCRIPTS',bundle)+'</body>',1)

def manifest(home, guides):
    catalog = []
    for a in re.findall(r'<article class="doc-card">.*?</article>', home, re.S):
        title = re.search(r'<div class="doc-title">(.*?)</div>',a,re.S)
        path = re.search(r'class="quick" href="([^"#]+)#',a)
        if not title or not path: raise ValueError('Incomplete homepage guide card')
        catalog.append({'path':path[1], 'title': text(title[1])})
    assert set(g['path'] for g in catalog)==set(guides), 'Homepage/guide list mismatch'
    topics, sections = [], []
    for g in catalog:
        page = guides[g['path']]
        quick = re.search(r'<section class="card kb-recall".*?</section>',page,re.S)
        assert quick, g['path']
        qmap = {}
        for id, name, cue in re.findall(r'<li><a href="#([^"]+)">(.*?)</a><span>(.*?)</span></li>',quick[0],re.S):
            qmap[id] = text(cue)
            topics.append({'path':g['path'],'guide':g['title'],'id':id,'title':text(name),'cue':text(cue)})
        ids = set()
        for m in re.finditer(r'<section\b[^>]*\bid="(L([123])-[^"]+)"[^>]*>(.*?)</section>',page,re.S):
            id, level, body = m.groups()
            h = [text(x) for x in re.findall(r'<h[234]\b[^>]*>(.*?)</h[234]>',body,re.S)]
            if not h: continue
            ids.add(id)
            sections.append({'path':g['path'],'guide':g['title'],'id':id,'level':int(level),'title':h[0],'headings':list(dict.fromkeys(h[1:])),'cue':qmap.get(id,'')})
        assert set(qmap)<=ids, f'Unindexed topics: {g["path"]} {set(qmap)-ids}'
    return {'guides':catalog,'topics':topics,'sections':sections}

class LinkCheck(HTMLParser):
    def __init__(self, s):
        super().__init__()
        self.ids, self.links = [], []
        self.feed(s)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag=='a' and 'href' in a: self.links.append(a['href'])
def validate(pages, data):
    parsed = {p:LinkCheck(s) for p,s in pages.items()}
    errors=[]
    for p,d in parsed.items():
        for id,c in Counter(d.ids).items():
            if c>1: errors.append(f'{p}: duplicate id {id}')
        for href in d.links:
            url=urlsplit(href)
            if url.scheme or url.netloc or not (url.path or url.fragment): continue
            target=posixpath.normpath(posixpath.join(posixpath.dirname(p),unquote(url.path))) if url.path else p
            if target not in parsed: errors.append(f'{p}: missing page {href}')
            elif url.fragment and unquote(url.fragment) not in parsed[target].ids: errors.append(f'{p}: missing anchor {href}')
    for row in data['sections']+data['topics']:
        if row['id'] not in parsed[row['path']].ids: errors.append('Missing indexed topic '+row['path']+'#'+row['id'])
    if errors: raise ValueError('\n'.join(errors))

def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--check',action='store_true'); args=parser.parse_args()
    paths={str(p.relative_to(ROOT)):p for p in sorted((ROOT/'docs').glob('*.html'))}
    home_path=ROOT/'index.html'
    originals={p:clean(path.read_text()) for p,path in paths.items()}
    home=clean(home_path.read_text())
    data=manifest(home,originals)
    result={}
    for g in data['guides']:
        path=g['path']; s=style(originals[path])
        # Keep the current in-guide search; this link opens the site-wide index.
        link='<a class="kb-global-link" href="../index.html#kb-global-search">Search all guides</a>'
        s,n=re.subn(r'(<a class="kb-back"[^>]*>.*?</a>)',lambda m:m[0]+marker('LINK',link),s,count=1,flags=re.S); assert n
        result[path]=script(s,GUIDE_JS,json_script('kb-guide-meta',g))
    home=style(home)
    home=home.replace('</header><h2>Core Java Concepts</h2>', '</header>'+marker('HOME',HOME_PANEL)+'<h2>Core Java Concepts</h2>',1)
    home=home.replace('<footer>',marker('PROGRESS',PROGRESS_PANEL)+'<footer>',1)
    result['index.html']=script(home,HOME_JS,json_script('kb-search-index',data))
    validate(result,data)
    stale=[]
    for p,s in result.items():
        path=ROOT/p
        if args.check:
            if path.read_text()!=s: stale.append(p)
        else: path.write_text(s)
    if stale: raise SystemExit('Generated HTML out of date: '+', '.join(stale))
    print(f'Validated {len(result)} pages, {len(data["sections"])} searchable sections, {len(data["topics"])} reviewable topics; all internal links and IDs valid.')
if __name__=='__main__': main()
