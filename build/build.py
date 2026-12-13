#!/usr/bin/env python3
"""Hati Padi Cottages static site build: 9 languages, SEO, two modes (live: clean URLs, art: .html links)."""
import json, os, shutil, sys, html
from jinja2 import Environment, FileSystemLoader
ROOT=os.path.dirname(os.path.abspath(__file__))
BASE='https://hatipadicottages.ganendrabn.workers.dev'   # change to the real domain at go-live
INDEX=False                                               # go-live: set True (removes noindex)
LANGS=[('en','','en'),('id','id/','id'),('fr','fr/','fr'),('es','es/','es'),('de','de/','de'),('ru','ru/','ru'),('ja','ja/','ja'),('ko','ko/','ko'),('zh','zh/','zh-Hans')]
FONTX={'ja':'&family=Noto+Serif+JP:wght@400;500','ko':'&family=Noto+Serif+KR:wght@400;500','zh':'&family=Noto+Serif+SC:wght@400;500'}
ROOMS={'bungalow':dict(slug='room-bungalow',gallery=['room-bungalow','hero-stay','room-bath','exp-walk','ig3'],occ=2,size=35,beds=1),
 'family':dict(slug='room-family',gallery=['room-family','offer-long','room-bath','offer-family','ig5'],occ=4,size=100,beds=2),
 'double':dict(slug='room-double',gallery=['offer-long','hero-unwind','room-bath','offer-pickup','ig1'],occ=2,size=25,beds=1)}
OFFERS={'long':dict(slug='offer-long-stay',gallery=['offer-long','room-bungalow','ig1','exp-walk','exp-library'],room_select=True,room=None),
 'golden':dict(slug='offer-golden-hour',gallery=['offer-golden','loc','hero-stay','ig3','room-bath'],room_select=False,room='bungalow'),
 'family':dict(slug='offer-family',gallery=['offer-family','room-family','ig5','offer-pickup','exp-walk'],room_select=False,room='family')}
SLIDE_IMG=['hero-stay','hero-eat','hero-swim','hero-unwind']
# DUMMY rates (IDR/night) from Kayak/Momondo OTA snapshots, Dec 2026. Placeholders: confirm with owner.
PRICES={'double':550000,'bungalow':800000,'family':1500000}
SEP={'en':',','ja':',','ko':',','zh':',','id':'.','es':'.','de':'.','fr':'\u202f','ru':'\u00a0'}
def price(l,k): return 'IDR\u00a0'+format(PRICES[k],',').replace(',',SEP[l])
REVIEWERS=[('Kak Redza',5),('Ilfi Achmad Nugraha',5),('Wita',4),('Prabu Rachwandy',5)]
CHECK='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l3.6 3.5L16 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
DASH='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
rd=lambda f:open(os.path.join(ROOT,'tpl',f),encoding='utf-8').read()
CSS_BASE,CSS_DET,CSS_TB=rd('base.css'),rd('detail.css'),rd('tb.css')
SN=dict(gword=rd('gword.svg'),glogo=rd('glogo.svg'),wasvg=rd('wa.svg'),mapsvg=rd('map.svg'),check=CHECK,dash=DASH)
env=Environment(loader=FileSystemLoader(os.path.join(ROOT,'tpl')),autoescape=True,trim_blocks=False)
CONTENT={l:json.load(open(os.path.join(ROOT,'content',l+'.json'),encoding='utf-8')) for l,_,_ in LANGS}
PAGES=[('index','home',None)]+[(v['slug'],'room',k) for k,v in ROOMS.items()]+[(v['slug'],'offer',k) for k,v in OFFERS.items()]

def link(mode,slug,folder='',rel=''):
    t=rel+folder
    if slug=='index': return (t or './') if mode=='live' else t+'index.html'
    return t+slug+('' if mode=='live' else '.html')
def url(slug,folder):
    return BASE+'/'+folder+('' if slug=='index' else slug)
def img_abs(f): return f'{BASE}/images/{f}.jpg'
def ld(o): return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')

def build(mode,out):
    if os.path.exists(out): shutil.rmtree(out)
    os.makedirs(out)
    for l,folder,hl in LANGS:
        L=CONTENT[l]; rel='../' if folder else ''
        for slug,kind,key in PAGES:
            alts=[dict(h=CONTENT[x]['hreflang'],url=url(slug,f),rel=link(mode,slug,f,rel),label=CONTENT[x]['label'],short=CONTENT[x]['short'],og=CONTENT[x]['og_locale']) for x,f,_ in LANGS]
            home=link(mode,'index','','') if not folder else link(mode,'index','','')
            hp='' if kind=='home' else home
            rooms=[dict(name=L['rooms'][k]['name'],short=L['rooms'][k]['short'],card=L['rooms'][k]['card'],price=L['ui']['price'].format(price(l,k)),img=ROOMS[k]['gallery'][0],alt=L['rooms'][k]['alts'][0],link=link(mode,ROOMS[k]['slug'])) for k in ROOMS]
            offers=[dict(name=L['offers'][k]['name'],short=L['offers'][k]['short'],img=OFFERS[k]['gallery'][0],alt=L['offers'][k]['alts'][0],link=link(mode,OFFERS[k]['slug'])) for k in OFFERS]
            canon=url(slug,folder)
            ctx=dict(L=L,rel=rel,home=home,hp=hp,alternates=alts,xdefault=url(slug,''),canon=canon,noindex=not INDEX,
                     font_extra=FONTX.get(l,''),rooms=rooms,offers=offers,is_home=kind=='home',**SN)
            hotel={'@type':'Hotel','@id':BASE+'/#hotel','name':'Hati Padi Cottages','url':BASE+'/',
                   'telephone':'+62 852 3842 4055','priceRange':'IDR 550,000–1,500,000',
                   'address':{'@type':'PostalAddress','streetAddress':'Jl. Raya Kelusa No. 18','addressLocality':'Payangan','addressRegion':'Bali','postalCode':'80572','addressCountry':'ID'},
                   'geo':{'@type':'GeoCoordinates','latitude':-8.4503247,'longitude':115.2522687}}
            if kind=='home':
                H=L['home']
                C=dict(slides=[dict(w=s['w'],h=s['h'],p=s['p'],alt=s['alt'],img=SLIDE_IMG[i]) for i,s in enumerate(H['slides'])],show=L['ui']['show'],slide=L['ui']['slide'],
                       msg=L['form']['msg'],locale=L['locale'],ctx=H['ctx'],
                       places=[dict(n=p['n'],t=p['t'] if i==0 else L['ui']['dur'].format(p['t'])) for i,p in enumerate(H['places'])])
                places=[dict(p,t=C['places'][i]['t']) for i,p in enumerate(H['places'])]
                reviews=[dict(who=w,stars=s,m=r['m'],t=r['t']) for (w,s),r in zip(REVIEWERS,H['reviews'])]
                hotel.update({'logo':BASE+'/images/logo-512.png','description':L['meta']['schema_desc'],'image':[img_abs(x) for x in ['hero-swim','intro','room-bungalow','room-family','loc']],
                    'checkinTime':'14:00','checkoutTime':'12:00','petsAllowed':False,'numberOfRooms':7,
                    'hasMap':'https://www.google.com/maps/search/?api=1&query=Hati+Padi+Cottages+Kelusa+Payangan+Bali',
                    'amenityFeature':[{'@type':'LocationFeatureSpecification','name':f,'value':True} for f in H['facil']],
                    'containsPlace':[{'@type':'HotelRoom','name':L['rooms'][k]['name'],'url':url(ROOMS[k]['slug'],folder)} for k in ROOMS]})
                lds=[{'@context':'https://schema.org',**hotel},
                     {'@context':'https://schema.org','@type':'WebSite','name':'Hati Padi Cottages','url':canon,'inLanguage':L['hreflang']},
                     {'@context':'https://schema.org','@type':'FAQPage','inLanguage':L['hreflang'],'mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in H['faq']]}]
                ctx.update(C=C,places=places,reviews=reviews,title=L['meta']['home_title'],desc=L['meta']['home_desc'],og_type='website',
                           og_image=img_abs('hero-swim'),og_alt=H['cover_alt'],lcp='hero-swim',ldjson=[ld(x) for x in lds],
                           css=CSS_BASE+CSS_TB,body_class='',nav_class='')
                tpl='home.html'
            else:
                src=ROOMS if kind=='room' else OFFERS; T=L['rooms' if kind=='room' else 'offers'][key]; S=src[key]
                U=L['room_ui'] if kind=='room' else L['offer_ui']
                if kind=='room': labels=U['facts_family'] if S['beds']>1 else U['facts']
                else: labels=T['facts_l']
                item=dict(name=T['name'],desc=T['desc'],inc=T['inc'],exc=T['exc'],terms=T.get('terms',[]),facts=list(zip(labels,T['facts'])),
                          gallery=[dict(f=f,alt=a) for f,a in zip(S['gallery'],T['alts'])],
                          addons=(L['room_ui']['addons'] if kind=='room' else T['addons']),room_select=S.get('room_select',False))
                others=[dict(o,link=o['link']) for o in (rooms if kind=='room' else offers) if o['link']!=link(mode,slug)]
                C=dict(msg=L['form']['msg'],locale=L['locale'],
                       offer=T['name'] if kind=='offer' else None,
                       room=(T['name'] if kind=='room' else (L['rooms'][S['room']]['name'] if S.get('room') else None)))
                crumb_parent=url('index',folder)+('#stay' if kind=='room' else '#offers')
                lds=[{'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
                        {'@type':'ListItem','position':1,'name':'Hati Padi Cottages','item':url('index',folder)},
                        {'@type':'ListItem','position':2,'name':U['crumb'],'item':crumb_parent},
                        {'@type':'ListItem','position':3,'name':T['name'],'item':canon}]}]
                if kind=='room':
                    lds.append({'@context':'https://schema.org','@type':'HotelRoom','name':T['name'],'description':T['desc'],'url':canon,'inLanguage':L['hreflang'],
                        'image':[img_abs(f) for f in S['gallery']],
                        'floorSize':{'@type':'QuantitativeValue','value':S['size'],'unitCode':'MTK'},
                        'occupancy':{'@type':'QuantitativeValue','maxValue':S['occ']},
                        'bed':{'@type':'BedDetails','numberOfBeds':S['beds'],'typeOfBed':'Queen'},
                        'amenityFeature':[{'@type':'LocationFeatureSpecification','name':a[0],'value':True} for a in T['inc']],
                        'containedInPlace':hotel})
                else:
                    lds.append({'@context':'https://schema.org','@type':'WebPage','name':T['title'],'description':T['meta'],'url':canon,'inLanguage':L['hreflang'],
                        'primaryImageOfPage':img_abs(S['gallery'][0]),'about':hotel})
                ctx.update(C=C,item=item,others=others,kind=kind,U=U,rprice=(L['ui']['price'].format(price(l,key)) if kind=='room' else ''),title=f"{T['title']} | {L['meta']['suffix']}",desc=T['meta'],og_type='website',
                           og_image=img_abs(S['gallery'][0]),og_alt=T['alts'][0],lcp=S['gallery'][0],ldjson=[ld(x) for x in lds],
                           css=CSS_BASE+CSS_DET+CSS_TB,body_class='ready rpage',nav_class='solid')
                tpl='detail.html'
            page=env.get_template(tpl).render(**ctx)
            os.makedirs(os.path.join(out,folder),exist_ok=True)
            open(os.path.join(out,folder,slug+'.html'),'w',encoding='utf-8').write(page)
    # 404 (English, absolute paths so it works at any depth)
    L=CONTENT['en']
    alts=[dict(h=CONTENT[x]['hreflang'],url=url('index',f),rel='/'+f,label=CONTENT[x]['label'],short=CONTENT[x]['short'],og=CONTENT[x]['og_locale']) for x,f,_ in LANGS]
    p=env.get_template('e404.html').render(L=L,rel='/',home='/',hp='/',alternates=alts,xdefault=BASE+'/',canon=BASE+'/404',noindex=True,font_extra='',
        title=L['e404']['title']+' | Hati Padi Cottages',desc=L['meta']['home_desc'],og_type='website',og_image=img_abs('hero-swim'),og_alt='',lcp='loc',ldjson=[],
        css=CSS_BASE+CSS_TB,body_class='ready',nav_class='solid',is_home=False,**SN)
    open(os.path.join(out,'404.html'),'w',encoding='utf-8').write(p)
    # assets
    shutil.copytree(os.path.join(ROOT,'assets','images'),os.path.join(out,'images'))
    shutil.copytree(os.path.join(ROOT,'assets','data'),os.path.join(out,'data'))
    # sitemap / robots / headers
    sm=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for slug,kind,key in PAGES:
        for l,f,hl in LANGS:
            sm.append(f'<url><loc>{url(slug,f)}</loc><changefreq>monthly</changefreq><priority>{"1.0" if slug=="index" else "0.8"}</priority>')
            for l2,f2,_ in LANGS: sm.append(f'<xhtml:link rel="alternate" hreflang="{CONTENT[l2]["hreflang"]}" href="{url(slug,f2)}"/>')
            sm.append(f'<xhtml:link rel="alternate" hreflang="x-default" href="{url(slug,"")}"/></url>')
    sm.append('</urlset>')
    open(os.path.join(out,'sitemap.xml'),'w').write('\n'.join(sm))
    open(os.path.join(out,'robots.txt'),'w').write(f'User-agent: *\nAllow: /\n\nSitemap: {BASE}/sitemap.xml\n')
    hd=('/*\n  X-Robots-Tag: noindex, nofollow\n' if not INDEX else '')+'/images/*\n  Cache-Control: public, max-age=604800\n/data/*\n  Cache-Control: public, max-age=86400\n'
    open(os.path.join(out,'_headers'),'w').write(hd)

if __name__=='__main__':
    langs=[l for l,_,_ in LANGS]
    missing=[l for l in langs if not os.path.exists(os.path.join(ROOT,'content',l+'.json'))]
    if missing: sys.exit('missing content: '+', '.join(missing))
    build('live',os.path.join(ROOT,'..','out','live'))
    build('art',os.path.join(ROOT,'..','out','art'))
    print('built',len(langs),'languages')
