import{readdirSync as L,readFileSync as S,writeFileSync as O,mkdirSync as K}from'fs'
let n=L('/input')[0],rows=S('/input/'+n,'utf8').split('\n');rows.pop()
let dig=(c:string)=>/\d/.test(c)
let nat=(x:string,y:string)=>{let a=0,b=0;while(a<x.length&&b<y.length){if(dig(x[a])&&dig(y[b])){let p=a,q=b;while(a<x.length&&dig(x[a]))a++;while(b<y.length&&dig(y[b]))b++;let u=x.slice(p,a).replace(/^0+/,'')||'0',v=y.slice(q,b).replace(/^0+/,'')||'0';if(u.length!=v.length)return u.length-v.length;if(u!=v)return u<v?-1:1}else{if(x[a]!=y[b])return x[a]<y[b]?-1:1;a++;b++}}return x.length-a-(y.length-b)}
rows.sort((x,y)=>nat(x.split('\t')[1]??'',y.split('\t')[1]??''))
K('/output',{recursive:true});O('/output/'+n.replace(/\.in$/,'.out'),rows.join('\n')+'\n')
