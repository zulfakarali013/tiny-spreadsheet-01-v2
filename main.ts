[MIN,MAX]=['min','max'].map(f=>a=>Math[f](...G(a)))
E=x=>{throw x}
[YEAR,MONTH,DAY]=[0,1,2].map(i=>s=>+new Date((s-25569)*864e5).toJSON().split(/\D/)[i])
U=x=>x.e||(x.trim?`"${x}"`:(x+'').toUpperCase())
TRUE=1
FALSE=0
T=v=>v.e?E(v.e):v
S=x=>x.big?x:U(+x===x?+x.toPrecision(15):T(x))
L=x=>x.toLowerCase?.()??x
R=(s,[a,u,b,w]=s.split(/:|(?<=\D)/),t=[])=>b?(Object.keys(W).map(q=>q[0]<a|q[0]>b|(y=+q.slice(1))<u|y>w||(t[y-u]||=[]).push(c(q))),t):T(c(s))
G=(a,f=T,g=v=>v===+v)=>a.map(q=>q.call?q():q).flat(2).map(f).filter(g)
SUM=(...a)=>eval(G(a).join`+`)
AVERAGE=a=>SUM(a)/G(a).length
COUNT=(...a)=>G(a,L).length
CONCAT=(...a)=>G(a,S,L).join``
IF=(c,a,b)=>(c?a:b)()
LEFT=(x,n)=>x.slice(0,n())
RIGHT=(x,n=_=>1)=>x.slice(-n())
LEN=x=>S(x).length
DATE=(y,m,d)=>Date.UTC(y,m()-1,d()+25569)/864e5/(y>1899)
MATCH=M=(v,t,x=Date)=>(x(t=t())?t.filter(r=>r[0]<=v).length:t.findIndex(r=>r[0]==v)+1)||E('#N/A')
VLOOKUP=(v,t,k,x)=>INDEX(t(),_=>M(v,t,x),k)
INDEX=(t,r,k=_=>1)=>t[r()-1]?.[k()-1]??E(r()?'#REF!':'#VALUE!')
c=(r,k=W[r]??'')=>k<':'?k<'0'?k.slice(1):+k:k>'>'?k[1]<'a'?k>'G':k:V[r]==V?E('#CIRC!'):V[r]??=(V[r]=V,eval(`try{v=${k.replace(/^=|\$/g,'').replace(/"([\d %]+|FALSE)"/g,'$1').replace(/([\w."]+)(=|<>)([\w."]+)/g,'L($1)$2L($3)').replace(/TRUE&|<"|0\^0|<>|[<>]=|--|[=&%^,]|[A-P]\d+(:\w+)?/g,m=>(z=' TRUE& "TRUE"+ <" !=" 0^0 NaN <> != = == & + % /100 ^ ** -- + , ,_=>'.split` `)[z.indexOf(m)+1]||(m>'@'?`R("${m}")`:m))};v.trim||v-v+1?v:E(/\\^|DA/.test(k)?'#NUM!':v==v?'#DIV/0!':'#VALUE!')}catch(e){({e:e.big?e:'#NAME?'})}`))
F=require('fs')
for(d of F.readdirSync(D='/input/')){V=[W={}];(t=F.readFileSync(D+d+'/workbook.txt')+'').replace(/(.+)\t(.*)/g,(_,r,k)=>W[r]=k);F.mkdirSync(o='/output/'+d);F.writeFileSync(o+'/values.txt',t.match(/.+(?=\t=)/g).map(r=>r+`\t${U(c(r))}\n`).join``)}
