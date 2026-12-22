import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'fs'
let f=R('/input')[0],r=F('/input/'+f,'utf8').split('\n');r.pop()
let d=(c:string)=>/\d/.test(c)
let cmp=(a:string,b:string)=>{let i=0,j=0;while(i<a.length&&j<b.length){let x=a[i],y=b[j];if(d(x)&&d(y)){let p=i,q=j;while(i<a.length&&d(a[i]))i++;while(j<b.length&&d(b[j]))j++;let u=a.slice(p,i).replace(/^0+/,'')||'0',v=b.slice(q,j).replace(/^0+/,'')||'0';if(u.length-v.length)return u.length-v.length;if(u<v)return-1;if(u>v)return 1}else{if(x<y)return-1;if(x>y)return 1;i++;j++}}return(a.length-i)-(b.length-j)}
r.sort((a,b)=>cmp(a.split('\t')[1]??'',b.split('\t')[1]??''))
M('/output',{recursive:true});W('/output/'+f.replace(/\.in$/,'.out'),r.join('\n')+'\n')
