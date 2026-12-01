import fs from'node:fs';const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>typeof v?.e=='string',TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z]\d{1,3}(?::[A-Z]\d{1,3})?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,A=s=>[s.charCodeAt(0)-64,+s.slice(1)],LV=['=<> < > <= >=','&','+ -','* /','^'];
function P(src){src=src.replaceAll('$','');
 const ts=[];let m,i=0,o;TOK.lastIndex=0;
 while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
 const op=v=>ts[i]?.[5]===v,ex=l=>{if(l>4)return pc();let a=ex(l+1);while((o=ts[i]?.[5])&&LV[l].includes(o))i++,a=['b',o,a,ex(l+1)];return a};
 const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const s=t[3].split(':'),p=A(s[0]),q=A(s[1]||s[0]);return s[1]?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',...p]}
  if(t[4]){const w=t[4].toUpperCase();
   if(op('(')){const a=[];i++;if(!op(')')){a.push(ex(0));while(op(',')){i++;a.push(ex(0))}}i++;return['f',w,a]}
   return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w]}
  const e=ex(0);i++;return e};
 const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:prim(),pc=()=>{let a=un();while(op('%')){i++;a=['p',0,a]}return a};
 return ex(0)}function W(text){const cells=new Map(),order=[],st=[];
 for(const line of text.split('\n')){if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=A(ref),x={c,r};
  if(s[0]==='='){x.a=P(s.slice(1));order.push([ref,c,r])}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s&&+s===+s?+s:s;cells.set(r*32+c,x)}
 const f=x=>isFinite(x)?x:E('#NUM!'),
 toN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))return v;
  if(typeof v==='boolean')return v?1:0;let s=v.trim(),d=s.endsWith('%');if(d)s=s.slice(0,-1);return s&&+s===+s?+s/(d?100:1):E('#VALUE!')},
 toT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15),
 rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,z=v=>typeof v==='number'?0:typeof v==='string'?'':false,
 Y=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
  if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a<+b?-1:+a>+b?1:0},
 rc=n=>n[0]==='r'?[n[1],n[2],n[1],n[2]]:n[0]==='g'?n.slice(1):null,
 G=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.i)return E('#CIRC!');
  if(x.b){for(let i=st.indexOf(x);i<st.length;)st[i++].i=1;return E('#CIRC!')}
  x.b=1;st.push(x);x.v=ev(x.a)??0;st.pop();x.b=0;return x.v},
 R=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o},
 K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=Y(x,v);
  if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
 gn=a=>{const v=toN(ev(a));return isE(v)?v:v|0},vc=(a,l,h)=>a.length<l||a.length>h,
 RQ=(a,i,l,h)=>vc(a,l,h)?E('#VALUE!'):rc(a[i])||E('#VALUE!'),
 S=(a,l)=>{if(vc(a,1,2))return E('#VALUE!');const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?gn(a[1]):1;if(isE(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)},
 J=(a,k)=>{if(vc(a,1,1))return E('#VALUE!');let n=toN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
 sm=x=>x.reduce((s,v)=>s+v,0),
 ag=(a,f)=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of R(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return f(o)},
 F={SUM:a=>ag(a,x=>f(sm(x))),AVERAGE:a=>ag(a,x=>x.length?f(sm(x)/x.length):E('#DIV/0!')),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of R(q))if(typeof v==='number')n++}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!isE(toN(v)))?1:0}}return n},
  IF:a=>{if(vc(a,2,3))return E('#VALUE!');const v=ev(a[0]),c=typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E('#VALUE!');if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{const q=RQ(a,1,3,4);if(isE(q))return q;const m=F.MATCH([a[0],['g',q[0],q[1],q[0],q[3]],a.length===4?a[3]:['l',1]]);return isE(m)?m:F.INDEX([a[1],['l',m],a[2]])},
  INDEX:a=>{const q=RQ(a,0,2,3);if(isE(q))return q;let r=gn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=gn(a[2]);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return G(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E('#N/A');const q=RQ(a,1,2,3);if(isE(q))return q;let t=1;if(a.length===3){t=gn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const k=K(v,R(q),t);return k<0?E('#N/A'):k+1},
  CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?R(q):[ev(n)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
  LEFT:a=>S(a,1),RIGHT:a=>S(a,0),LEN:a=>{if(vc(a,1,1))return E('#VALUE!');const t=toT(ev(a[0]));return isE(t)?t:t.length},
  DATE:a=>{if(vc(a,3,3))return E('#VALUE!');const p=a.map(gn);for(const x of p)if(isE(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=Math.round(Date.UTC(y,m-1,d)/864e5+25569);return s<61||s>2958465?E('#NUM!'):s},
  YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)};function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return G(n[1],n[2]);if(k==='g')return E('#VALUE!');if(k==='n')return E('#NAME?');
  if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x}if(k==='p'){const x=toN(ev(n[2]));return isE(x)?x:x/100}if(k==='f')return(F[n[1]]||(_=>E('#NAME?')))(n[2]);
  return H(n[1],ev(n[2]),ev(n[3]))}function H(op,a,b){if(op==='&'){const s=toT(a),t=toT(b);return isE(s)?s:isE(t)?t:s+t}
  if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=Y(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
  const x=toN(a),y=toN(b);if(isE(x))return x;if(isE(y))return y;if(op==='/')return y===0?E('#DIV/0!'):f(x/y);
  if(op==='^'){const p=x===0&&y===0?E('#NUM!'):x===0&&y<0?E('#DIV/0!'):Math.pow(x,y);return isE(p)?p:p!==p?E('#NUM!'):f(p)}
  return f(op==='+'?x+y:op==='-'?x-y:x*y)}const Z=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);return order.map(([ref,c,r])=>ref+'\t'+Z(G(c,r))+'\n').join('')}for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
