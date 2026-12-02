import json,re,sys,os,subprocess
R=os.path.dirname(os.path.abspath(__file__));REPO=os.path.dirname(os.path.dirname(R))
B7=open(REPO+'/motor/b7/anim.src.html',encoding='utf-8').read().split('\n')
def between(txt,a,b):
    i=txt.index(a);j=txt.index(b,i);return txt[i:j]
src='\n'.join(B7)
core_start=src.index('<script>')+len('<script>')
core=src[core_start:src.index('/* ------------------------------------------------------------------ scenes')]
core=core.replace('const W=1080,H=1920,DUR=51.7224,SR=44100;','const W=1920,H=1080,DUR=__DUR__,SR=44100;')
core=re.sub(r'const VOICE_B64="__VOICE_B64__";\n','',core);core=core.replace('const SPEECH=[];\n','')
core=core.replace('const hy=-388;paper(CIRC(0,hy,88,26)','const hy=-388;if(o.long){const hc=o.hairCol||INK;paper(RR(-100,hy-78,200,250,80),hc,{seed:id+21,jit:1.2,ol:6,shb:8})}paper(CIRC(0,hy,88,26)')
post=between(src,'function post(t)','function renderAt')
sfx=between(src,'const A={ready:false}','async function prepareAudio');
sfx=sfx[:sfx.index('const CUTS=')]+sfx[sfx.index('function buildSfx'):]
def words_to_caps(words):
    caps=[];cur=[]
    def flush(nxt):
        nonlocal cur
        if not cur:return
        t0=cur[0]['t'];t1=nxt if nxt is not None else cur[-1]['t']+cur[-1]['d']+.25
        t1=min(t1,cur[-1]['t']+cur[-1]['d']+.6)
        toks=[w['w'] for w in cur];up=[x.upper() for x in toks]
        best=max(range(len(up)),key=lambda i:len(re.sub(r'\W','',up[i])))
        if len(re.sub(r'\W','',up[best]))>=5: up[best]='*'+up[best]
        caps.append([round(t0,3),round(t1,3),' '.join(up)]);cur=[]
    for i,w in enumerate(words):
        cur.append(w);txt=' '.join(x['w'] for x in cur);end=re.search(r'[.!?,:;]$',w['w'])
        if len(cur)>=4 or len(txt)>=24 or end:
            flush(words[i+1]['t'] if i+1<len(words) else None)
    flush(None)
    return caps
def norm(s):return re.sub(r'[^\wÀ-ÿ]','',s.lower())
def build(ch):
    A=json.load(open(f'{REPO}/audio/longo01-cap{ch:02d}.json'));words=A['words'];DUR=A['dur']+.4
    shots_src=open(f'{R}/shots/ch{ch:02d}.js',encoding='utf-8').read()
    # anchors: lista no formato //@ frase | (conteudo) ; usamos JSON de ancoras no arquivo: const ANCH=[...]
    anch=re.findall(r'^\s*\[\s*"([^"]*)"\s*,\s*\{',shots_src,re.M)
    toks=[norm(w['w']) for w in words];starts=[];pos=0
    for a in anch:
        if not a:starts.append(0.0);continue
        parts=[norm(x) for x in a.split() if norm(x)];found=None
        for i in range(pos,len(toks)-len(parts)+1):
            if toks[i:i+len(parts)]==parts:found=i;break
        if found is None:
            print('ANCORA NAO ACHADA:',a);found=pos
        starts.append(words[found]['t']-.05 if found>0 else 0.0);pos=found+1
    caps=words_to_caps(words)
    js=shots_src+'\nPAIRS.forEach(p=>SHOTS.push(mkShot(p[1])));\nSHOTS.forEach((s,i)=>{s.t0=__ST__[i];s.t1=i+1<SHOTS.length?__ST__[i+1]:DUR;});'
    js=js.replace('__ST__',json.dumps(starts))
    tail=open(R+'/tail.js',encoding='utf-8').read().replace('__CAPS__',json.dumps(caps,ensure_ascii=False)).replace('__POST__',post).replace('__SFX__',sfx)
    world=open(R+'/world.js',encoding='utf-8').read()
    html='<!doctype html><meta charset="utf-8"><title>cap</title><style>@font-face{font-family:"Anton";src:url(data:font/woff2;base64,__ANTON__) format("woff2");font-weight:400;font-display:block}body{margin:0;background:#000}canvas{display:block}</style><canvas id="cv"></canvas><script>\n'+core.replace('__DUR__',str(DUR))+'\n'+world+'\nconst SHOTS=[];\n'+js+'\n'+tail
    anton=open(REPO+'/motor/historia/anton.b64').read().strip()
    out=f'{R}/out/ch{ch:02d}';os.makedirs(out,exist_ok=True)
    open(f'{out}/index.html','w',encoding='utf-8').write(html.replace('__ANTON__',anton))
    json.dump({'dur':DUR,'n':len(SHOTS) if False else len(starts),'starts':starts},open(f'{out}/meta.json','w'))
    print('cap',ch,'dur',DUR,'shots',len(starts),'caps',len(caps))
if __name__=='__main__':
    for a in sys.argv[1:]:build(int(a))
