[MIN,MAX]=['min','max'].map(f=>a=>Math[f](...G(a)))
E=x=>{throw x}
U=x=>x.trim?`"${x}"`:(x+'').toUpperCase()
TRUE=1
FALSE=0
T=v=>v.e?E(v.e):v
S=x=>x.big?x:U(+x===x?+x.toPrecision(15):x)
L=x=>x.big?x.toLowerCase():x
R=(s,[a,u,b,w]=s.split(/:|(?<=\D)/),t=[])=>b?(Object.keys(W).map(q=>q[0]<a|q[0]>b|(y=+q.slice(1))<u|y>w||(t[y-u]||=[]).push(c(q))),t):T(c(s))
X=a=>a.map(f=>f.call?f():f).flat(2)
N=v=>v===+v
G=a=>X(a).map(T).filter(N)
SUM=(...a)=>eval(G(a).join`+`)
AVERAGE=a=>SUM(a)/G(a).length
COUNT=(...a)=>X(a).filter(N).length
CONCAT=(...a)=>X(a).map(T).map(S).join``
IF=(c,a,b)=>(c?a:b)()
LEFT=(x,n)=>x.slice(0,n())
RIGHT=(x,n=_=>1)=>x.slice(-n())
LEN=x=>S(x).length
DATE=(y,m,d)=>y<1900?E('#NUM!'):Date.UTC(y,m()-1,d()+25569)/864e5
;[YEAR,MONTH,DAY]=[0,1,2].map(i=>s=>+new Date((s-25569)*864e5).toJSON().split(/\D/)[i])
MATCH=M=(v,t,x=Date)=>(t=t(),x()?t.filter(r=>r[0]<=v).length:t.findIndex(r=>r[0]==v)+1)||E('#N/A')
VLOOKUP=(v,t,k,x)=>INDEX(t(),_=>M(v,t,x),k)
INDEX=(t,r,k=_=>1)=>t[r()-1]?.[k()-1]??E(r()<1?'#VALUE!':'#REF!')
c=(r,k=W[r]??"'")=>k<':'?eval(k<'0'?k+"'":k):k>'>'?{TRUE:!0,FALSE:!1}[k]??k:V[r]==V?E('#CIRC!'):V[r]??=(V[r]=V,eval(`try{v=${k.slice(1).replace(/"([\d %]+|FALSE)"/g,'$1').replace(/([\w."]+)(=|<>)([\w."]+)/g,'L($1)$2L($3)').replace(/TRUE&|<"|0\^0|<>|[<>]=|--|[=&%^,]|[A-P]\d+(:\w+)?/g,m=>(z=' TRUE& "TRUE"+ <" !=" 0^0 {} <> != = == & + % /100 ^ ** -- + , ,_=>'.split` `)[z.indexOf(m)+1]||(m>'@'?`R("${m}")`:m))};v.trim||v-v+1?v:E(/\\^/.test(k)?'#NUM!':/"\\*/.test(k)?'#VALUE!':'#DIV/0!')}catch(e){({e:e.big?e:'#NAME?'})}`))
F=require('fs')
for(d of F.readdirSync(D='/input/')){V=[W={}];(t=(F.readFileSync(D+d+'/workbook.txt')+'').split`$`.join``).replace(/(.+)\t(.*)/g,(_,r,k)=>W[r]=k);F.mkdirSync(o='/output/'+d);F.writeFileSync(o+'/values.txt',t.match(/.+(?=\t=)/g).map(r=>r+`\t${(v=c(r)).e||U(v)}\n`).join``)}
