import json,re
S='/tmp/claude-0/-home-claude/cf2c0b38-ef28-5983-8725-d1a108c3a815/scratchpad/'
src=open(S+'b5/anim.src.html').read().split('\n')
i_sc=[i for i,l in enumerate(src) if l.startswith('/* ------------------------------------------------------------------ scenes')][0]
i_cap=[i for i,l in enumerate(src) if l.startswith('/* ------------------------------------------------------------------ captions')][0]
head='\n'.join(src[:i_sc]);tail='\n'.join(src[i_cap:])
scenes=open(S+'b6/scenes.js').read()
SEG=[(0.0,3.198,["VOCÊ ABRIU O *CELULAR*","SÓ PRA VER","UMA COISA *RÁPIDA*"]),
(3.635,4.849,["JÁ FAZ","*UMA HORA*"]),(5.353,7.728,["SEU *CÉREBRO*","NÃO ESTÁ","SE *DIVERTINDO*"]),(8.202,9.499,["ELE ESTÁ","*APOSTANDO*"]),
(10.034,12.896,["CADA *DESLIZE*","É UMA ALAVANCA","DE *CASSINO*"]),(13.404,15.298,["ÀS VEZES VEM","UM VÍDEO *INCRÍVEL*"]),(15.797,17.389,["ÀS VEZES VEM","*LIXO*"]),
(17.838,21.100,["E ESSA *INCERTEZA*","É EXATAMENTE","O QUE *VICIA*"]),(21.514,23.734,["PORQUE A *DOPAMINA*","NÃO É O *PRAZER*","DE VER"]),(24.194,26.126,["É A *VONTADE*","DE VER O *PRÓXIMO*"]),
(26.579,27.879,["O *PRAZER*","VAI CAINDO"]),(28.266,29.937,["MAS A *VONTADE*","CONTINUA"]),(30.309,32.015,["E O *FEED*","NÃO TEM *FIM*"]),(32.408,34.054,["NENHUMA","*PÁGINA* ACABANDO"]),
(34.403,35.924,["NENHUM *SINAL*","PRA *PARAR*"]),(36.344,38.504,["AÍ O *CÉREBRO*","ENTRA NO","*AUTOMÁTICO*"]),(38.929,40.534,["O *DEDO*","SE MEXE *SOZINHO*"]),
(40.997,42.815,["MAS EXISTE","UM *TRUQUE* SIMPLES"]),(43.157,44.780,["ANTES DO","PRÓXIMO *DESLIZE*"]),(45.096,47.501,["PARE POR","*CINCO* SEGUNDOS","E *PERGUNTE*"]),
(47.857,48.834,["EU QUERO","*VER* ISSO?"]),(49.115,50.536,["OU SÓ QUERO","O *PRÓXIMO*?"]),(50.949,52.186,["*CINCO*","SEGUNDOS"]),(52.513,54.379,["É O *BASTANTE*","PRA QUEBRAR","O *CICLO*"]),
(54.707,58.790,["PORQUE O *FEED*","SÓ FUNCIONA","ENQUANTO VOCÊ","NÃO ESTÁ *PENSANDO*"])]
caps=[]
for k,(a,b,ch) in enumerate(SEG):
    w=[len(re.sub(r'[* ]','',c))+.5*c.count(' ') for c in ch];tot=sum(w);acc=0
    for j,c in enumerate(ch):
        t0=a+acc/tot*(b-a)-(.03 if j else 0)
        acc+=w[j]
        t1=a+acc/tot*(b-a) if j<len(ch)-1 else b+.18
        if j<len(ch)-1:t1=a+acc/tot*(b-a)-.03
        caps.append([round(max(.05,t0),3),round(t1,3),c])
capjs='const CAPS='+json.dumps(caps,ensure_ascii=False)+';'
tail_lines=tail.split('\n')
# replace CAPS line
out=[];skip=False
for l in tail_lines:
    if l.startswith('const CAPS='):out.append(capjs)
    else:out.append(l)
tail='\n'.join(out)
# EV replacement
ev=open(S+'b6/ev.js').read()
a=tail.index('const EV=[];');b=tail.index('function buildSfx')
tail=tail[:a]+ev+'\n'+tail[b:]
html=head+'\n'+scenes+'\n'+tail
html=html.replace('DUR=52.11425','DUR=59.0106').replace('Buraco Através da Terra','O Cérebro no Feed').replace('o que aconteceria se você caísse num buraco que atravessa a Terra','o que acontece no seu cérebro quando você rola o feed')
html=html.replace('max="52114"','max="59011"').replace('0:00 / 0:52','0:00 / 0:59')
open(S+'b6/anim.src.html','w').write(html)
anton=open(S+'b2/anton.b64').read().strip();voice=open(S+'b6/voice.b64').read().strip()
open(S+'b6/test.html','w').write(html.replace('__ANTON_B64__',anton).replace('__VOICE_B64__',voice))
print(len(caps),'caps',len(html))
