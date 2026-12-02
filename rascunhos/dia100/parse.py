import re,json,pathlib
R=pathlib.Path(__file__).resolve().parent.parent.parent
src=(R/'rascunhos/dia100/roteiro-mestre.txt').read_text(encoding='utf-8').splitlines()
scenes=[];chap=0;day=1;cur=None;title=None
for l in src:
    l=l.strip()
    if not l or l.startswith('# '): continue
    if l.startswith('## CAP'):
        chap=int(re.search(r'CAP (\d+)',l).group(1));title=l;continue
    m=re.match(r'\[DIA (\d+)\]',l)
    if m: day=int(m.group(1));continue
    m=re.match(r'\[CENA: (.*)\]',l)
    if m:
        cur={'chap':chap,'day':day,'cena':m.group(1),'lines':[],'sfx':[]};scenes.append(cur);continue
    m=re.match(r'\[SFX: (.*)\]',l)
    if m and cur: cur['sfx'].append(len(cur['lines']));continue
    if l.startswith('['): continue
    if cur: cur['lines'].append(l)
for i,s in enumerate(scenes):s['i']=i+1
HOOK=3  # cenas 1-3 em ElevenLabs
chaps={}
for s in scenes: chaps.setdefault(s['chap'],[]).append(s)
out=R/'roteiros'
for c,ss in chaps.items():
    ss2=[s for s in ss if not (s['i']<=HOOK)]
    if ss2: (out/f'dia100-cap{c:02d}.txt').write_text('\n\n'.join(' '.join(s['lines']) for s in ss2 if s['lines'])+'\n',encoding='utf-8')
hook=' '.join(' '.join(s['lines']) for s in scenes[:HOOK])
(R/'rascunhos/dia100/hook.txt').write_text(hook,encoding='utf-8')
json.dump(scenes,open(R/'rascunhos/dia100/scenes.json','w'),ensure_ascii=False,indent=0)
print(len(scenes),'cenas;',len(hook),'chars no gancho;',sum(len(' '.join(s['lines'])) for s in scenes[HOOK:]),'chars edge')
print([ (c,len(ss)) for c,ss in chaps.items()])
print([s['i'] for s in scenes if not s['lines']])
