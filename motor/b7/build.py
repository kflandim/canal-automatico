import json,re
S='/tmp/claude-0/-home-claude/cf2c0b38-ef28-5983-8725-d1a108c3a815/scratchpad/'
src=open(S+'b5/anim.src.html').read().split('\n')
i_sc=[i for i,l in enumerate(src) if l.startswith('/* ------------------------------------------------------------------ scenes')][0]
i_cap=[i for i,l in enumerate(src) if l.startswith('/* ------------------------------------------------------------------ captions')][0]
head='\n'.join(src[:i_sc]);tail='\n'.join(src[i_cap:])
b6=open(S+'b6/scenes.js').read();helpers=b6[:b6.index('/* ---- shots */')]
scenes=helpers+open(S+'b7/shots7.js').read()
SEG=[(0.0,2.632,["SEU *CPF* PODE ESTAR","NAS MÃOS DE UM *HACKER*"]),(3.017,3.490,["*AGORA*"]),
(4.094,8.032,["DIA *6* DE NOVEMBRO","CRIMINOSOS *INVADIRAM*","A CAIXA VIDA","E *PREVIDÊNCIA*"]),(8.386,10.431,["SEIS DIAS DEPOIS","A EMPRESA *AVISOU*"]),
(10.786,13.302,["*7,6 MILHÕES*","DE CLIENTES"]),(13.590,15.613,["NOME E CPF","*EXPOSTOS*"]),(15.976,17.415,["EM MUITOS CASOS","FOI *MAIS*"]),
(17.713,20.934,["*ENDEREÇO*","*TELEFONE*","*E-MAIL*","DATA DE *NASCIMENTO*"]),
(21.438,26.989,["*CALMA*","ATÉ AGORA","NÃO HÁ *INDÍCIO*","DE QUE *SENHAS*","DADOS *BANCÁRIOS*","OU *SALDOS*","FORAM ATINGIDOS"]),
(27.394,29.651,["NO MESMO DIA","O *PIX* DA CAIXA","*TRAVOU*"]),(30.007,32.002,["NINGUÉM *CONFIRMOU*","LIGAÇÃO COM","O *ATAQUE*"]),(32.428,34.333,["MAS O *PERIGO* REAL","COMEÇA *AGORA*"]),
(34.750,35.794,["SEU *TELEFONE* TOCA"]),(36.136,37.380,["A *VOZ* SABE","SEU *NOME*"]),(37.623,38.898,["SABE SEU *CPF*"]),(39.179,39.631,["E *DIZ*"]),
(39.982,42.003,["*FAÇA UM PIX*","PRA PROTEGER","SEUS *DADOS*"]),(42.444,43.687,["A *CAIXA*","JÁ AVISOU"]),(43.980,45.283,["ELA *NUNCA*","PEDE ISSO"]),
(45.595,47.472,["SE ALGUÉM LIGAR","SABENDO SEU *CPF*"]),(47.692,49.271,["ISSO NÃO *PROVA*","QUE É A *CAIXA*"]),(49.565,50.656,["PROVA QUE É","*GOLPE*"]),(50.994,51.722,["*DESLIGA*"])]
caps=[]
for k,(a,b,ch) in enumerate(SEG):
    w=[len(re.sub(r'[* ]','',c))+.5*c.count(' ') for c in ch];tot=sum(w);acc=0
    for j,c in enumerate(ch):
        t0=a+acc/tot*(b-a)-(.03 if j else 0);acc+=w[j]
        t1=a+acc/tot*(b-a)-.03 if j<len(ch)-1 else b+.15
        caps.append([round(max(.05,t0),3),round(t1,3),c])
capjs='const CAPS='+json.dumps(caps,ensure_ascii=False)+';'
tail='\n'.join(capjs if l.startswith('const CAPS=') else l for l in tail.split('\n'))
ev=open(S+'b7/ev.js').read();a=tail.index('const EV=[];');b=tail.index('function buildSfx');tail=tail[:a]+ev+'\n'+tail[b:]
html=head+'\n'+scenes+'\n'+tail
html=html.replace('DUR=52.11425','DUR=51.7224').replace('Buraco Através da Terra','Golpe Pós Vazamento').replace('o que aconteceria se você caísse num buraco que atravessa a Terra','o ataque à Caixa Vida e Previdência e o golpe do Pix')
html=html.replace('max="52114"','max="51722"').replace('0:00 / 0:52','0:00 / 0:52')
open(S+'b7/anim.src.html','w').write(html)
anton=open(S+'b2/anton.b64').read().strip();voice=open(S+'b7/voice.b64').read().strip()
open(S+'b7/test.html','w').write(html.replace('__ANTON_B64__',anton).replace('__VOICE_B64__',voice))
print(len(caps),'caps',len(html))
